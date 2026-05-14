import { useMemo } from "react";

/**
 * useFilteredActivities — derives a filtered and sorted activity list
 * from the raw activities array, based on the active filter and sort mode.
 *
 * Also computes a filtered summary when a student filter is active.
 *
 * @param {Array} activities     — raw activity list from the API
 * @param {Object} globalSummary — summary stats from the API (unfiltered)
 * @param {string|null} filterByStudent — student name to filter by, or null for all
 * @param {"default"|"name"|"hours"} sortMode — current sort mode
 *
 * @returns {{
 *   displayActivities: Array,
 *   displaySummary: Object,
 *   uniqueStudentNames: string[]
 * }}
 */
export default function useFilteredActivities(
  activities,
  globalSummary,
  filterByStudent,
  sortMode
) {
  // Unique student names, sorted alphabetically, for the filter pills
  const uniqueStudentNames = useMemo(() => {
    const names = [...new Set(activities.map((activity) => activity.name))];
    names.sort((a, b) => a.localeCompare(b));
    return names;
  }, [activities]);

  // Filter → Sort pipeline
  const displayActivities = useMemo(() => {
    let result = activities;

    // 1. Filter by student name
    if (filterByStudent) {
      result = result.filter((activity) => activity.name === filterByStudent);
    }

    // 2. Sort
    if (sortMode !== "default") {
      result = [...result];
      if (sortMode === "name") {
        result.sort((a, b) => a.name.localeCompare(b.name));
      } else if (sortMode === "hours") {
        result.sort((a, b) => b.hours - a.hours);
      }
    }

    return result;
  }, [activities, filterByStudent, sortMode]);

  // Scoped summary — when a student is selected, compute stats from their data only
  const displaySummary = useMemo(() => {
    if (!filterByStudent) return globalSummary;

    const studentActivities = activities.filter(
      (activity) => activity.name === filterByStudent
    );
    const totalHours = studentActivities.reduce(
      (sum, activity) => sum + activity.hours,
      0
    );

    return {
      total_entries: studentActivities.length,
      total_hours: Math.round(totalHours * 100) / 100,
      most_active_user: filterByStudent,
    };
  }, [globalSummary, activities, filterByStudent]);

  return {
    displayActivities,
    displaySummary,
    uniqueStudentNames,
  };
}
