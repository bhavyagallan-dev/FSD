import React, { useMemo, useState } from "react";
import Analytics from "./components/Analytics.jsx";
import TaskForm from "./components/TaskForm.jsx";
import TaskList from "./components/TaskList.jsx";

const startingTasks = [
  {
    id: 1,
    title: "Plan the week ahead",
    description: "Take a few minutes to map out the most important things.",
    priority: "High",
    completed: false,
  },
  {
    id: 2,
    title: "Reply to project messages",
    description: "Catch up on the team chat and answer any open questions.",
    priority: "Medium",
    completed: true,
  },
  {
    id: 3,
    title: "Tidy up my workspace",
    description: "Clear my desk so it feels nice to work at tomorrow.",
    priority: "Low",
    completed: false,
  },
];

function App() {
  const [tasks, setTasks] = useState(startingTasks);
  const [filter, setFilter] = useState("All");
  const [sortByPriority, setSortByPriority] = useState(false);

  const completedTasks = tasks.filter((task) => task.completed).length;
  const completionPercentage = tasks.length
    ? Math.round((completedTasks / tasks.length) * 100)
    : 0;

  const visibleTasks = useMemo(() => {
    const filteredTasks = tasks.filter((task) => {
      if (filter === "Pending") return !task.completed;
      if (filter === "Completed") return task.completed;
      return true;
    });

    if (!sortByPriority) return filteredTasks;

    const priorityOrder = { High: 3, Medium: 2, Low: 1 };
    return [...filteredTasks].sort(
      (first, second) =>
        priorityOrder[second.priority] - priorityOrder[first.priority],
    );
  }, [tasks, filter, sortByPriority]);

  function addTask(taskDetails) {
    setTasks((currentTasks) => [
      ...currentTasks,
      { ...taskDetails, id: Date.now(), completed: false },
    ]);
  }

  function toggleTask(taskId) {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task,
      ),
    );
  }

  function deleteTask(taskId) {
    setTasks((currentTasks) =>
      currentTasks.filter((task) => task.id !== taskId),
    );
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="#" aria-label="Daylight home">
          <span className="brand-mark">d</span>
          <span>daylight</span>
        </a>

        <div className="sidebar-label">WORKSPACE</div>
        <a className="side-link active" href="#tasks">
          <span className="side-icon">▦</span>
          My tasks
        </a>
        <a className="side-link" href="#analytics">
          <span className="side-icon">◷</span>
          Overview
        </a>

        <div className="sidebar-note">
          <span className="note-sun">✳</span>
          <p>Small steps add up. Keep going!</p>
        </div>
        <div className="profile">
          <div className="profile-avatar">Y</div>
          <div>
            <strong>Your workspace</strong>
            <span>Personal plan</span>
          </div>
          <span className="profile-dots">···</span>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div className="breadcrumb">Workspace <span>/</span> My tasks</div>
          <div className="today-label">
            <span className="today-dot" />
            A fresh start, one task at a time
          </div>
        </header>

        <div className="dashboard">
          <section className="welcome">
            <div>
              <p className="eyebrow">YOUR DAY, YOUR PACE</p>
              <h1>Make today count<span>.</span></h1>
              <p className="welcome-copy">
                A little progress is still progress. What would you like to get
                done?
              </p>
            </div>
            <div className="welcome-art" aria-hidden="true">
              <span className="art-sun">✳</span>
              <span className="art-line" />
              <span className="art-dot" />
            </div>
          </section>

          <section id="analytics" className="analytics-section">
            <div className="section-heading">
              <div>
                <h2>Your progress</h2>
                <p>A quick look at how you’re doing</p>
              </div>
              <span className="live-label"><span /> LIVE</span>
            </div>
            <Analytics
              totalTasks={tasks.length}
              completedTasks={completedTasks}
              completionPercentage={completionPercentage}
            />
          </section>

          <section className="task-layout" id="tasks">
            <div className="task-column">
              <div className="section-heading task-heading">
                <div>
                  <h2>Your tasks <span className="task-total">{tasks.length}</span></h2>
                  <p>Keep your priorities close</p>
                </div>
                <button
                  className={`sort-button${sortByPriority ? " selected" : ""}`}
                  onClick={() => setSortByPriority((current) => !current)}
                  type="button"
                  aria-pressed={sortByPriority}
                >
                  <span className="sort-icon">↕</span>
                  {sortByPriority ? "Priority: High to Low" : "Sort by priority"}
                </button>
              </div>
              <TaskList
                tasks={visibleTasks}
                filter={filter}
                onFilterChange={setFilter}
                onToggle={toggleTask}
                onDelete={deleteTask}
              />
            </div>

            <aside className="form-column">
              <TaskForm onAddTask={addTask} />
              <div className="tip-card">
                <span className="tip-icon">✦</span>
                <div>
                  <strong>A small tip</strong>
                  <p>Give your most important task a high priority to stay focused.</p>
                </div>
              </div>
            </aside>
          </section>
          <footer className="footer">Made for a more mindful workday <span>✳</span></footer>
        </div>
      </main>
    </div>
  );
}

export default App;
