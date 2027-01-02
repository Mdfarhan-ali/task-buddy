
import { useState } from "react";

import "./App.css";

import useTasks from "./hooks/useTasks";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";

function App() {
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [filter, setFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const {
    tasks,
    addTask,
    toggleTaskCompletion,
    removeTask,
    editTask,
  } = useTasks();

  const filteredTasks = tasks.filter(task => {
    if (filter === "Pending" && searchQuery) {
      return task.isDone === false && task.title.toLowerCase().includes(searchQuery.toLowerCase());
    }

    if (filter === "Completed" && searchQuery) {
      return task.isDone === true && task.title.toLowerCase().includes(searchQuery.toLowerCase());
    }

    if (filter === "Pending") {
      return task.isDone === false;
    }

    if (filter === "Completed") {
      return task.isDone === true;
    }

    return task.title.toLowerCase().includes(searchQuery.toLowerCase());
  });

  return (
    <div className={`app ${isDarkMode ? "dark" : ""}`}>
      <header>

        <button
          className="theme-toggle"
          type="button"
          onClick={() =>
            setIsDarkMode((currentMode) => !currentMode)
          }
          aria-label={`Switch to ${isDarkMode ? "light" : "dark"
            } mode`}
          aria-pressed={isDarkMode}
        >
          <span aria-hidden="true">
            {isDarkMode ? "☀" : "☾"}
          </span>

          <span>
            {isDarkMode ? "Light mode" : "Dark mode"}
          </span>
        </button>

        <h1>TaskBuddy</h1>
        <p>Manage your tasks easily</p>
      </header>

      <main>
        <TaskForm onAddTask={addTask} />

        <div className="mt-4 flex flex-col gap-4">
          
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search tasks..."
          aria-label="Search tasks"
          className="w-full rounded-xl border border-slate-700 bg-slate-800/80 px-4 py-3 text-sm text-white placeholder:text-slate-400 outline-none transition-all duration-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
        />


        <h2>My Tasks ({filteredTasks.length})</h2>

        <div className="task-filters">
          {["All", "Pending", "Completed"].map(option => (
            <button
              key={option}
              type="button"
              onClick={() => setFilter(option)}
              className={`rounded-lg px-5 py-2.5 text-sm font-semibold transition-all duration-200 ${filter === option
                  ? "bg-blue-600 text-white shadow-md shadow-blue-500/20"
                  : "bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white"
                }`}
            >
              {option}
            </button>
          ))}
        </div>
        </div>



        <TaskList
          tasks={filteredTasks}
          onToggle={toggleTaskCompletion}
          onEdit={editTask}
          onDelete={removeTask}
          isDarkMode={isDarkMode} // Pass the dark mode state to TaskList
          filter={filter} // Pass the current filter to TaskList
        />

      </main>
    </div>
  );
}

export default App;
