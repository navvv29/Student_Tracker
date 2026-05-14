/**
 * API service module for Student Activity Tracker.
 * All backend communication is centralized here.
 * Components should never import axios directly — use these functions instead.
 *
 * Uses relative URLs so it works both in development (via Vite proxy)
 * and in production (Flask serves frontend + API from the same origin).
 */

import axios from "axios";

const apiClient = axios.create({
  headers: { "Content-Type": "application/json" },
  timeout: 10000,
});

/**
 * Normalize an Axios error into a user-friendly error message string.
 * Handles network errors, server errors, and unexpected formats.
 * @param {Error} error — the caught error from an Axios call.
 * @returns {string} A human-readable error message.
 */
function normalizeError(error) {
  if (!error.response) {
    return "Cannot reach the server. Please check if the backend is running.";
  }

  const { data, status } = error.response;

  if (data?.error) {
    return Array.isArray(data.error) ? data.error.join(" ") : data.error;
  }

  if (status === 404) return "Resource not found.";
  if (status >= 500) return "Server error. Please try again later.";
  return `Unexpected error (${status}).`;
}

/**
 * Fetch all activities from the backend.
 * @returns {Promise<Array<{ id: number, name: string, activity: string, hours: number, created_at: string }>>}
 */
export async function fetchActivities() {
  try {
    const response = await apiClient.get("/activities");
    return response.data;
  } catch (error) {
    throw new Error(normalizeError(error));
  }
}

/**
 * Create a new activity.
 * @param {{ name: string, activity: string, hours: number }} activityData
 * @returns {Promise<Object>} The newly created activity record.
 */
export async function createActivity(activityData) {
  try {
    const response = await apiClient.post("/activities", activityData);
    return response.data;
  } catch (error) {
    throw new Error(normalizeError(error));
  }
}

/**
 * Delete an activity by its ID.
 * @param {number} activityId
 * @returns {Promise<Object>} Deletion confirmation message.
 */
export async function deleteActivity(activityId) {
  try {
    const response = await apiClient.delete(`/activities/${activityId}`);
    return response.data;
  } catch (error) {
    throw new Error(normalizeError(error));
  }
}

/**
 * Fetch summary statistics (total entries, total hours, most active user).
 * @returns {Promise<{ total_entries: number, total_hours: number, most_active_user: string }>}
 */
export async function fetchSummary() {
  try {
    const response = await apiClient.get("/summary");
    return response.data;
  } catch (error) {
    throw new Error(normalizeError(error));
  }
}
