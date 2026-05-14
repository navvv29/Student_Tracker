import { useState } from "react";
import { createActivity } from "../services/api";
import { Plus, Loader2 } from "lucide-react";

/**
 * ActivityForm — form for adding a new student activity.
 * Includes client-side validation, loading state, and inline error messages.
 *
 * @param {{ onActivityAdded: () => void }} props
 *   - onActivityAdded: callback invoked after a successful submission to refresh data.
 */
export default function ActivityForm({ onActivityAdded }) {
  const [studentName, setStudentName] = useState("");
  const [activityName, setActivityName] = useState("");
  const [hoursSpent, setHoursSpent] = useState("");
  const [validationErrors, setValidationErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serverError, setServerError] = useState("");

  /**
   * Validate form fields. Returns an object of field → error message.
   * An empty object means all fields are valid.
   */
  const validateFields = () => {
    const errors = {};
    if (!studentName.trim()) {
      errors.studentName = "Student name is required.";
    }
    if (!activityName.trim()) {
      errors.activityName = "Activity name is required.";
    }
    if (!hoursSpent) {
      errors.hoursSpent = "Hours is required.";
    } else if (isNaN(hoursSpent) || parseFloat(hoursSpent) <= 0) {
      errors.hoursSpent = "Hours must be a positive number.";
    }
    return errors;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setServerError("");

    const errors = validateFields();
    setValidationErrors(errors);
    if (Object.keys(errors).length > 0) return;

    setIsSubmitting(true);
    try {
      await createActivity({
        name: studentName.trim(),
        activity: activityName.trim(),
        hours: parseFloat(hoursSpent),
      });
      // Reset form on success
      setStudentName("");
      setActivityName("");
      setHoursSpent("");
      setValidationErrors({});
      onActivityAdded();
    } catch (error) {
      setServerError(error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form className="activity-form" onSubmit={handleSubmit} id="activity-form">
      {/* Student Name */}
      <div className="form-group">
        <input
          id="input-student-name"
          className="liquid-glass form-input"
          type="text"
          placeholder="Student name"
          value={studentName}
          onChange={(event) => setStudentName(event.target.value)}
          disabled={isSubmitting}
        />
        {validationErrors.studentName && (
          <span className="form-error">{validationErrors.studentName}</span>
        )}
      </div>

      {/* Activity Name */}
      <div className="form-group">
        <input
          id="input-activity-name"
          className="liquid-glass form-input"
          type="text"
          placeholder="Activity name"
          value={activityName}
          onChange={(event) => setActivityName(event.target.value)}
          disabled={isSubmitting}
        />
        {validationErrors.activityName && (
          <span className="form-error">{validationErrors.activityName}</span>
        )}
      </div>

      {/* Hours + Submit */}
      <div className="form-row">
        <div className="form-group form-group-hours">
          <input
            id="input-hours-spent"
            className="liquid-glass form-input"
            type="number"
            step="0.5"
            min="0"
            placeholder="Hours spent"
            value={hoursSpent}
            onChange={(event) => setHoursSpent(event.target.value)}
            disabled={isSubmitting}
          />
          {validationErrors.hoursSpent && (
            <span className="form-error">{validationErrors.hoursSpent}</span>
          )}
        </div>

        <button
          id="submit-activity-btn"
          type="submit"
          className="liquid-glass-strong submit-btn"
          disabled={isSubmitting}
        >
          <span className="btn-icon-wrap">
            {isSubmitting ? (
              <Loader2 size={16} className="spin" />
            ) : (
              <Plus size={16} />
            )}
          </span>
          <span>{isSubmitting ? "Adding..." : "Add Activity"}</span>
        </button>
      </div>

      {/* Server error message */}
      {serverError && <p className="form-server-error">{serverError}</p>}
    </form>
  );
}
