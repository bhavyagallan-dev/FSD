import React, { useState } from "react";

function TaskForm({ onAddTask }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("Medium");

  function handleSubmit(event) {
    event.preventDefault();
    if (!title.trim() || !description.trim()) return;

    onAddTask({
      title: title.trim(),
      description: description.trim(),
      priority,
    });
    setTitle("");
    setDescription("");
    setPriority("Medium");
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <div className="form-title-row">
        <div className="form-plus">+</div>
        <div>
          <h2>Add a task</h2>
          <p>One thing at a time.</p>
        </div>
      </div>

      <label htmlFor="task-title">Task title</label>
      <input
        id="task-title"
        type="text"
        placeholder="e.g. Finish the project"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        required
      />

      <label htmlFor="task-description">Description</label>
      <textarea
        id="task-description"
        placeholder="Add a few details..."
        rows="3"
        value={description}
        onChange={(event) => setDescription(event.target.value)}
        required
      />

      <label htmlFor="task-priority">Priority</label>
      <select
        id="task-priority"
        value={priority}
        onChange={(event) => setPriority(event.target.value)}
      >
        <option>Low</option>
        <option>Medium</option>
        <option>High</option>
      </select>

      <button className="add-button" type="submit">
        <span>+</span> Add task
      </button>
    </form>
  );
}

export default TaskForm;
