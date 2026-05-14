import { Users, Clock, BarChart2, Filter } from "lucide-react";

/**
 * SummaryPanel — displays summary statistics in three stat cards.
 * When `filtered` is true, shows a visual indicator that stats are scoped to one student.
 */
export default function SummaryPanel({ summary, loading, filtered }) {
  const stats = [
    {
      label: "Total Entries",
      value: loading ? "—" : summary.total_entries,
      icon: <BarChart2 size={18} />,
    },
    {
      label: "Total Hours",
      value: loading ? "—" : summary.total_hours,
      icon: <Clock size={18} />,
    },
    {
      label: filtered ? "Viewing" : "Most Active",
      value: loading ? "—" : summary.most_active_user,
      icon: filtered ? <Filter size={18} /> : <Users size={18} />,
    },
  ];

  return (
    <div className="summary-panel" id="summary-panel">
      {stats.map((stat) => (
        <div key={stat.label} className={`liquid-glass stat-card ${filtered ? "stat-card-filtered" : ""}`}>
          <div className="stat-icon-wrap">{stat.icon}</div>
          <p className="stat-label">{stat.label}</p>
          <p className="stat-value">{stat.value}</p>
        </div>
      ))}
    </div>
  );
}
