"""
Flask REST API for Student Activity Tracker.
Provides endpoints for creating, reading, deleting activities and viewing summaries.

In production, also serves the built React frontend as static files.
"""

import os
from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
from database import init_db, insert_activity, get_all_activities, delete_activity, get_summary

# Path to the built frontend (created by `npm run build` in /frontend)
FRONTEND_BUILD_DIR = os.path.join(os.path.dirname(__file__), "..", "frontend", "dist")

app = Flask(__name__, static_folder=FRONTEND_BUILD_DIR, static_url_path="")
CORS(app)

# Initialize the database on startup
init_db()


# ── API Routes ──

@app.route("/activities", methods=["POST"])
def create_activity():
    """Create a new activity. Expects JSON with name, activity, and hours."""
    try:
        data = request.get_json()
        if not data:
            return jsonify({"error": "Request body must be valid JSON"}), 400

        name = data.get("name", "").strip()
        activity = data.get("activity", "").strip()
        hours = data.get("hours")

        # Validation
        errors = []
        if not name:
            errors.append("Name is required and cannot be empty.")
        if not activity:
            errors.append("Activity is required and cannot be empty.")
        if hours is None:
            errors.append("Hours is required.")
        else:
            try:
                hours = float(hours)
                if hours <= 0:
                    errors.append("Hours must be a positive number.")
            except (ValueError, TypeError):
                errors.append("Hours must be a valid number.")

        if errors:
            return jsonify({"error": errors}), 400

        new_activity = insert_activity(name, activity, hours)
        return jsonify(new_activity), 201

    except Exception as e:
        return jsonify({"error": f"Internal server error: {str(e)}"}), 500


@app.route("/activities", methods=["GET"])
def list_activities():
    """Return all activities as a JSON array."""
    try:
        activities = get_all_activities()
        return jsonify(activities), 200
    except Exception as e:
        return jsonify({"error": f"Internal server error: {str(e)}"}), 500


@app.route("/activities/<int:activity_id>", methods=["DELETE"])
def remove_activity(activity_id):
    """Delete an activity by its ID."""
    try:
        deleted = delete_activity(activity_id)
        if not deleted:
            return jsonify({"error": f"Activity with ID {activity_id} not found."}), 404
        return jsonify({"message": f"Activity {activity_id} deleted successfully."}), 200
    except Exception as e:
        return jsonify({"error": f"Internal server error: {str(e)}"}), 500


@app.route("/summary", methods=["GET"])
def summary():
    """Return summary statistics."""
    try:
        data = get_summary()
        return jsonify(data), 200
    except Exception as e:
        return jsonify({"error": f"Internal server error: {str(e)}"}), 500


# ── Frontend Serving (Production) ──

@app.route("/", defaults={"path": ""})
@app.route("/<path:path>")
def serve_frontend(path):
    """
    Serve the React frontend.
    If the requested file exists in the build dir, serve it.
    Otherwise, serve index.html (for client-side routing).
    """
    if path and os.path.exists(os.path.join(FRONTEND_BUILD_DIR, path)):
        return send_from_directory(FRONTEND_BUILD_DIR, path)
    return send_from_directory(FRONTEND_BUILD_DIR, "index.html")


if __name__ == "__main__":
    app.run(debug=True, port=5000)
