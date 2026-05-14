import { useState, useEffect, useCallback } from "react";
import { fetchActivities, fetchSummary } from "../services/api";

/**
 * Default (empty) summary object used before data is loaded.
 */
const EMPTY_SUMMARY = {
  total_entries: 0,
  total_hours: 0,
  most_active_user: "N/A",
};

/**
 * useActivityData — custom hook that owns all data fetching and state
 * for activities and summary. Provides a `refreshData` callback that
 * components can call after creating or deleting activities.
 *
 * @returns {{
 *   activities: Array,
 *   summary: Object,
 *   isLoadingActivities: boolean,
 *   isLoadingSummary: boolean,
 *   activitiesError: string,
 *   refreshData: () => Promise<void>
 * }}
 */
export default function useActivityData() {
  const [activities, setActivities] = useState([]);
  const [summary, setSummary] = useState(EMPTY_SUMMARY);
  const [isLoadingActivities, setIsLoadingActivities] = useState(true);
  const [isLoadingSummary, setIsLoadingSummary] = useState(true);
  const [activitiesError, setActivitiesError] = useState("");

  const refreshData = useCallback(async () => {
    setIsLoadingActivities(true);
    setIsLoadingSummary(true);
    setActivitiesError("");

    try {
      const [activitiesResult, summaryResult] = await Promise.all([
        fetchActivities(),
        fetchSummary(),
      ]);
      setActivities(activitiesResult);
      setSummary(summaryResult);
    } catch (error) {
      setActivitiesError(
        error.message || "Failed to load data. Is the backend running?"
      );
    } finally {
      setIsLoadingActivities(false);
      setIsLoadingSummary(false);
    }
  }, []);

  // Fetch on mount
  useEffect(() => {
    refreshData();
  }, [refreshData]);

  return {
    activities,
    summary,
    isLoadingActivities,
    isLoadingSummary,
    activitiesError,
    refreshData,
  };
}
