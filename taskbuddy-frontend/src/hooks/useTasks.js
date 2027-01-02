
import { useState, useEffect } from "react";

import {
  createTask,
  getAllTasks,
  updateTask,
  deleteTask,
} from "../services/taskService";

function useTasks() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    getAllTasks()
      .then((data) => {
        setTasks(data);
      })
      .catch((error) => {
        console.error("Failed to fetch tasks:", error);
      });
  }, []);

  // Add a new task
  const addTask = async (title, priority) => {
    const task = await createTask({
      title,
      priority,
      isDone: false,
    });

    setTasks((currentTasks) => [...currentTasks, task]);
  };

  // Toggle task completion
  const toggleTaskCompletion = async (taskId) => {
    const currentTask = tasks.find((task) => task.id === taskId);

    if (!currentTask) return;

    const updatedTask = {
      ...currentTask,
      isDone: !currentTask.isDone,
    };

    // Update the UI immediately
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === taskId ? updatedTask : task
      )
    );

    try {
      await updateTask(taskId, updatedTask);
    } catch (error) {
      console.error("Failed to update task:", error);

      // Restore the previous state if the API fails
      setTasks((currentTasks) =>
        currentTasks.map((task) =>
          task.id === taskId ? currentTask : task
        )
      );
    }
  };

  // Delete a task
  const removeTask = async (taskId) => {
    await deleteTask(taskId);

    setTasks((currentTasks) =>
      currentTasks.filter((task) => task.id !== taskId)
    );
  };

  // Edit a task
  const editTask = async (taskId, title, priority) => {
    const currentTask = tasks.find((task) => task.id === taskId);

    if (!currentTask) return;

    const updatedTask = {
      ...currentTask,
      title,
      priority,
    };

    const savedTask = await updateTask(taskId, updatedTask);

    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === taskId ? savedTask : task
      )
    );
  };

  return {
    tasks,
    addTask,
    toggleTaskCompletion,
    removeTask,
    editTask,
  };
}

export default useTasks;
