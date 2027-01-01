import TaskItem from "./TaskItem";

function TaskList({
  tasks,
  onToggle,
  onEdit,
  onDelete,
  isDarkMode,
  filter,
}) {
  if (tasks.length === 0) {
    const emptyMessage = {
      All: "No tasks yet. Add a task to get started! 🚀",
      Pending: "No pending tasks. You're all caught up! 🎉",
      Completed: "No completed tasks yet. Finish a task to see it here! 💪",
    };

    return (
      <p
        className={`py-4 text-center ${isDarkMode ? "text-slate-400" : "text-slate-500"
          }`}
      >
        {emptyMessage[filter]}
      </p>
    );
  }


  return (
    <div className="flex flex-col gap-3">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onToggle={onToggle}
          onEdit={onEdit}
          onDelete={onDelete}
          isDarkMode={isDarkMode}
        />
      ))}
    </div>
  );
}

export default TaskList;