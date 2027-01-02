
import { useState } from "react";

function TaskForm({ onAddTask }) {
  const [newTask, setNewTask] = useState("");
  const [newTaskPriority, setNewTaskPriority] = useState("MEDIUM");

  const handleSubmit = async (event) => {
    event.preventDefault();

    const title = newTask.trim();

    if (!title) return;

    try {
      await onAddTask(title, newTaskPriority);

      setNewTask("");
      setNewTaskPriority("MEDIUM");
    } catch (error) {
      console.error("Failed to create task:", error);
    }
  };

  return (
    <form className="task-input" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="What needs to be done?"
        value={newTask}
        onChange={(event) => setNewTask(event.target.value)}
      />

      <label className="priority-select">
        <span className="sr-only">Priority</span>

        <select
          value={newTaskPriority}
          onChange={(event) =>
            setNewTaskPriority(event.target.value)
          }
        >
          <option value="HIGH">High</option>
          <option value="MEDIUM">Medium</option>
          <option value="LOW">Low</option>
        </select>
      </label>

      <button type="submit">Add Task</button>
    </form>
  );
}

export default TaskForm;
