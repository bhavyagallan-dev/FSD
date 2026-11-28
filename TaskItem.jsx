import React from "react";

function TaskItem({ task, onToggle, onDelete }) {
  return (
    <article className={`task-item${task.completed ? " completed" : ""}`}>
      <button
        className="task-check"
        type="button"
        onClick={() => onToggle(task.id)}
        aria-label={task.completed ? "Mark as pending" : "Mark as completed"}
        aria-pressed={task.completed}
      >
        {task.completed && <span>✓</span>}
      </button>
      <div className="task-details">
        <div className="task-title-row">
          <h3>{task.title}</h3>
          <span className={`priority-badge ${task.priority.toLowerCase()}`}>
            <span /> {task.priority}
          </span>
        </div>
        <p>{task.description}</p>
        <button
          className="complete-button"
          type="button"
          onClick={() => onToggle(task.id)}
        >
          {task.completed ? "Mark as pending" : "Mark as completed"}
        </button>
      </div>
      <button
        className="delete-button"
        type="button"
        onClick={() => onDelete(task.id)}
        aria-label={`Delete ${task.title}`}
        title="Delete task"
      >
        ×
      </button>
    </article>
  );
}

export default TaskItem;
