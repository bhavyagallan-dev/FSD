import React from "react";
import TaskItem from "./TaskItem.jsx";

const filters = ["All", "Pending", "Completed"];

function TaskList({ tasks, filter, onFilterChange, onToggle, onDelete }) {
  return (
    <div className="task-list-card">
      <div className="filter-tabs" role="tablist" aria-label="Filter tasks">
        {filters.map((filterName) => (
          <button
            className={filter === filterName ? "filter-tab active" : "filter-tab"}
            key={filterName}
            onClick={() => onFilterChange(filterName)}
            type="button"
            role="tab"
            aria-selected={filter === filterName}
          >
            {filterName}
          </button>
        ))}
      </div>

      {tasks.length ? (
        <div className="task-items">
          {tasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              onToggle={onToggle}
              onDelete={onDelete}
            />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <div className="empty-icon">✳</div>
          <h3>No tasks here just yet</h3>
          <p>Add a task or choose another filter to see what’s on your list.</p>
        </div>
      )}
    </div>
  );
}

export default TaskList;
