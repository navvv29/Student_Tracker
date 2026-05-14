import { Trash2, Loader2 } from "lucide-react";
import { deleteActivity } from "../services/api";
import { useState } from "react";

/**
 * ActivityTable — displays all activities in a styled table with per-row delete.
 * Explicitly handles loading, error, and empty states.
 *
 * @param {{
 *   activities: Array,
 *   loading: boolean,
 *   error: string,
 *   onActivityDeleted: () => void
 * }} props
 */
export default function ActivityTable({
  activities,
  loading,
  error,
  onActivityDeleted,
}) {
  const [deletingActivityId, setDeletingActivityId] = useState(null);
  const [deleteError, setDeleteError] = useState("");

  const handleDelete = async (activityId) => {
    setDeletingActivityId(activityId);
    setDeleteError("");
    try {
      await deleteActivity(activityId);
      onActivityDeleted();
    } catch (error) {
      setDeleteError(error.message);
    } finally {
      setDeletingActivityId(null);
    }
  };

  // ── Loading State ──
  if (loading) {
    return (
      <div className="table-state" id="table-loading">
        <Loader2 size={32} className="spin" style={{ color: "rgba(255,255,255,0.6)" }} />
        <p>Loading activities...</p>
      </div>
    );
  }

  // ── Error State ──
  if (error) {
    return (
      <div className="table-state" id="table-error">
        <p className="table-error">{error}</p>
      </div>
    );
  }

  // ── Empty State ──
  if (activities.length === 0) {
    return (
      <div className="table-state" id="table-empty">
        <p>No activities recorded yet.</p>
        <p className="table-sub">Add your first activity from the form.</p>
      </div>
    );
  }

  // ── Data State ──
  return (
    <div className="activity-table-wrap">
      {/* Delete error banner */}
      {deleteError && (
        <div className="delete-error-banner" id="delete-error">
          {deleteError}
          <button
            className="delete-error-dismiss"
            onClick={() => setDeleteError("")}
          >
            ✕
          </button>
        </div>
      )}

      {/* Table header */}
      <div className="table-header-row">
        <span className="th">Name</span>
        <span className="th">Activity</span>
        <span className="th th-hours">Hours</span>
        <span className="th th-action"></span>
      </div>

      {/* Table body */}
      <div className="table-body">
        {activities.map((activityItem) => (
          <div
            key={activityItem.id}
            className="liquid-glass table-row"
            id={`activity-row-${activityItem.id}`}
          >
            <span className="td td-name">{activityItem.name}</span>
            <span className="td td-activity">{activityItem.activity}</span>
            <span className="td td-hours">{activityItem.hours}h</span>
            <span className="td td-action">
              <button
                id={`delete-btn-${activityItem.id}`}
                className="liquid-glass delete-btn"
                onClick={() => handleDelete(activityItem.id)}
                disabled={deletingActivityId === activityItem.id}
                title="Delete activity"
                aria-label={`Delete ${activityItem.name}'s ${activityItem.activity}`}
              >
                {deletingActivityId === activityItem.id ? (
                  <Loader2 size={14} className="spin" />
                ) : (
                  <Trash2 size={14} />
                )}
              </button>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
