import { Users, BarChart2, ClipboardList } from "lucide-react";

/**
 * RightPanelHeader — icon buttons that control activity table sorting.
 * - Users: Sort alphabetically by student name
 * - BarChart2: Sort by hours (highest first)
 * - ClipboardList: Reset to default (chronological) order
 */
export default function RightPanelHeader({ sortMode, onSortChange }) {
  const buttons = [
    {
      key: "name",
      icon: <Users size={18} />,
      title: "Sort by Name (A→Z)",
      mode: "name",
    },
    {
      key: "hours",
      icon: <BarChart2 size={18} />,
      title: "Sort by Hours (High→Low)",
      mode: "hours",
    },
    {
      key: "default",
      icon: <ClipboardList size={18} />,
      title: "Default Order (Newest First)",
      mode: "default",
    },
  ];

  return (
    <div className="right-panel-header" id="right-panel-header">
      <div className="liquid-glass icon-pill-group">
        {buttons.map((btn) => (
          <button
            key={btn.key}
            className={`icon-btn ${sortMode === btn.mode ? "icon-btn-active" : ""}`}
            title={btn.title}
            id={`sort-btn-${btn.key}`}
            onClick={() => onSortChange(btn.mode)}
            aria-label={btn.title}
          >
            {btn.icon}
          </button>
        ))}
      </div>
    </div>
  );
}
