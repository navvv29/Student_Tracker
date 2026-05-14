import { useState } from "react";
import Navbar from "./components/Navbar";
import ActivityForm from "./components/ActivityForm";
import SummaryPanel from "./components/SummaryPanel";
import ActivityTable from "./components/ActivityTable";
import RightPanelHeader from "./components/RightPanelHeader";
import useActivityData from "./hooks/useActivityData";
import useFilteredActivities from "./hooks/useFilteredActivities";

const VIDEO_BACKGROUND_URL =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260315_073750_51473149-4350-4920-ae24-c8214286f323.mp4";

/**
 * App — root layout component for Student Activity Tracker.
 *
 * Responsibilities:
 * - Two-panel layout (left: form/summary, right: activity table)
 * - Mobile tab toggle for responsive view
 * - Wires data hooks to presentational components
 */
export default function App() {
  // ── Data fetching ──
  const {
    activities,
    summary,
    isLoadingActivities,
    isLoadingSummary,
    activitiesError,
    refreshData,
  } = useActivityData();

  // ── View state ──
  const [sortMode, setSortMode] = useState("default");
  const [filterByStudent, setFilterByStudent] = useState(null);
  const [mobileTab, setMobileTab] = useState("form");

  // ── Derived display data ──
  const { displayActivities, displaySummary, uniqueStudentNames } =
    useFilteredActivities(activities, summary, filterByStudent, sortMode);

  // ── Active badges for the table title ──
  const isFiltered = filterByStudent !== null;
  const isSorted = sortMode !== "default";

  return (
    <>
      {/* Video Background */}
      <video
        className="video-bg"
        autoPlay
        loop
        muted
        playsInline
        id="video-background"
      >
        <source src={VIDEO_BACKGROUND_URL} type="video/mp4" />
      </video>

      {/* Fallback gradient for browsers without video support */}
      <div className="bg-fallback" />

      {/* Main Layout */}
      <div className="app-container" id="app-container">

        {/* Mobile Tab Toggle — visible only on small screens */}
        <div className="mobile-tabs" id="mobile-tabs">
          <button
            className={`liquid-glass mobile-tab-btn ${mobileTab === "form" ? "active" : ""}`}
            onClick={() => setMobileTab("form")}
          >
            Dashboard
          </button>
          <button
            className={`liquid-glass mobile-tab-btn ${mobileTab === "table" ? "active" : ""}`}
            onClick={() => setMobileTab("table")}
          >
            Activities
          </button>
        </div>

        {/* ── LEFT PANEL: Form, Filters, Summary ── */}
        <div
          className={`left-panel ${mobileTab !== "form" ? "mobile-hidden" : ""}`}
          id="left-panel"
        >
          <div className="liquid-glass-strong left-panel-inner">
            <Navbar />

            {/* Hero heading + student filter pills */}
            <div className="hero-section">
              <h1 className="hero-heading">
                Track /<br />
                student <span className="hero-accent">activity</span>
              </h1>

              <div className="hero-pills" id="filter-pills">
                <button
                  className={`liquid-glass pill ${!isFiltered ? "pill-active" : ""}`}
                  onClick={() => setFilterByStudent(null)}
                >
                  All Students
                </button>
                {uniqueStudentNames.map((studentName) => (
                  <button
                    key={studentName}
                    className={`liquid-glass pill ${filterByStudent === studentName ? "pill-active" : ""}`}
                    onClick={() => setFilterByStudent(studentName)}
                  >
                    {studentName}
                  </button>
                ))}
              </div>
            </div>

            {/* Activity creation form */}
            <ActivityForm onActivityAdded={refreshData} />

            {/* Summary statistics */}
            <SummaryPanel
              summary={displaySummary}
              loading={isLoadingSummary}
              filtered={isFiltered}
            />
          </div>
        </div>

        {/* ── RIGHT PANEL: Activity Table ── */}
        <div
          className={`right-panel ${mobileTab !== "table" ? "mobile-hidden" : ""}`}
          id="right-panel"
        >
          <RightPanelHeader sortMode={sortMode} onSortChange={setSortMode} />

          <div className="liquid-glass-strong right-panel-inner">
            <h2 className="table-title">
              Activity Log
              {isFiltered && <span className="sort-badge">{filterByStudent}</span>}
              {isSorted && (
                <span className="sort-badge">
                  {sortMode === "name" ? "A→Z" : "Hours ↓"}
                </span>
              )}
            </h2>

            <ActivityTable
              activities={displayActivities}
              loading={isLoadingActivities}
              error={activitiesError}
              onActivityDeleted={refreshData}
            />
          </div>
        </div>
      </div>
    </>
  );
}
