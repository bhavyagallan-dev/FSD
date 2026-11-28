import React from "react";

function Analytics({ totalTasks, completedTasks, completionPercentage }) {
  const stats = [
    { label: "Total tasks", value: totalTasks, icon: "▤", color: "lavender" },
    { label: "Completed", value: completedTasks, icon: "✓", color: "mint" },
    {
      label: "Completion rate",
      value: `${completionPercentage}%`,
      icon: "↗",
      color: "peach",
    },
  ];

  return (
    <div className="analytics-grid">
      {stats.map((stat) => (
        <article className="stat-card" key={stat.label}>
          <div className={`stat-icon ${stat.color}`}>{stat.icon}</div>
          <div>
            <p>{stat.label}</p>
            <strong>{stat.value}</strong>
          </div>
          {stat.label === "Completion rate" && (
            <div className="progress-track" aria-label={`${completionPercentage}% completed`}>
              <span style={{ width: `${completionPercentage}%` }} />
            </div>
          )}
        </article>
      ))}
    </div>
  );
}

export default Analytics;
