"""
SQLite database module for Student Activity Tracker.
Handles database initialization, connection management, and all CRUD operations.

All functions use context managers to guarantee connections are closed
even if an exception occurs during query execution.
"""

import sqlite3
import os
from contextlib import contextmanager

DATABASE_PATH = os.path.join(os.path.dirname(__file__), "activities.db")


@contextmanager
def get_connection():
    """
    Context manager that yields a database connection with row factory enabled.
    Automatically commits on success and closes the connection on exit.
    """
    connection = sqlite3.connect(DATABASE_PATH)
    connection.row_factory = sqlite3.Row
    try:
        yield connection
        connection.commit()
    except Exception:
        connection.rollback()
        raise
    finally:
        connection.close()


def init_db():
    """Initialize the database schema. Creates the activities table if it doesn't exist."""
    with get_connection() as connection:
        connection.execute(
            """
            CREATE TABLE IF NOT EXISTS activities (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                activity TEXT NOT NULL,
                hours REAL NOT NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
            """
        )


def insert_activity(name: str, activity: str, hours: float) -> dict:
    """Insert a new activity record and return it as a dictionary."""
    with get_connection() as connection:
        cursor = connection.execute(
            "INSERT INTO activities (name, activity, hours) VALUES (?, ?, ?)",
            (name, activity, hours),
        )
        new_activity_id = cursor.lastrowid
        row = connection.execute(
            "SELECT * FROM activities WHERE id = ?", (new_activity_id,)
        ).fetchone()
        return dict(row)


def get_all_activities() -> list:
    """Return all activities as a list of dictionaries, ordered newest first."""
    with get_connection() as connection:
        rows = connection.execute(
            "SELECT * FROM activities ORDER BY created_at DESC"
        ).fetchall()
        return [dict(row) for row in rows]


def delete_activity(activity_id: int) -> bool:
    """Delete an activity by its ID. Returns True if a row was actually deleted."""
    with get_connection() as connection:
        cursor = connection.execute(
            "DELETE FROM activities WHERE id = ?", (activity_id,)
        )
        return cursor.rowcount > 0


def get_summary() -> dict:
    """
    Return aggregate statistics:
    - total_entries: count of all activity records
    - total_hours:   sum of all hours logged
    - most_active_user: the student with the highest cumulative hours
    """
    with get_connection() as connection:
        # Aggregate counts
        stats = connection.execute(
            "SELECT COUNT(*) AS total_entries, "
            "COALESCE(SUM(hours), 0) AS total_hours "
            "FROM activities"
        ).fetchone()

        # Student with the most hours
        most_active_row = connection.execute(
            "SELECT name, SUM(hours) AS cumulative_hours "
            "FROM activities "
            "GROUP BY name "
            "ORDER BY cumulative_hours DESC "
            "LIMIT 1"
        ).fetchone()

        return {
            "total_entries": stats["total_entries"],
            "total_hours": round(stats["total_hours"], 2),
            "most_active_user": most_active_row["name"] if most_active_row else "N/A",
        }
