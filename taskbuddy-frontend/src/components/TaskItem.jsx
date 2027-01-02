import { useState } from "react";

function TaskItem({
  task,
  onToggle,
  onEdit,
  onDelete,
  isDarkMode,
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);
  const [editPriority, setEditPriority] = useState(
    task.priority || "MEDIUM"
  );

  const handleSave = async () => {
    const title = editTitle.trim();

    if (!title) return;

    try {
      await onEdit(task.id, title, editPriority);
      setIsEditing(false);
    } catch (error) {
      console.error("Failed to edit task:", error);
    }
  };

  const handleCancel = () => {
    setEditTitle(task.title);
    setEditPriority(task.priority || "MEDIUM");
    setIsEditing(false);
  };

  const cardStyle = task.isDone
    ? isDarkMode
      ? "border-slate-700 bg-slate-800/70"
      : "border-slate-200 bg-slate-100"
    : isDarkMode
      ? "border-slate-700 bg-slate-800"
      : "border-slate-200 bg-white";

  const titleStyle = task.isDone
    ? isDarkMode
      ? "text-slate-400 line-through decoration-slate-500"
      : "text-slate-500 line-through decoration-slate-400"
    : isDarkMode
      ? "text-slate-100"
      : "text-slate-800";

  const inputStyle = isDarkMode
    ? "border-slate-700 bg-slate-900 text-white"
    : "border-slate-300 bg-white text-slate-800";

  const priorityStyles = {
    HIGH: "bg-red-500",
    MEDIUM: "bg-amber-400",
    LOW: "bg-emerald-500",
  };

  return (
    <div
      className={`flex flex-wrap items-center gap-4 rounded-2xl border p-5 transition-colors duration-200 ${cardStyle}`}
    >
      {/* Custom completion checkbox */}
      <label className="flex shrink-0 cursor-pointer items-center">
        <input
          type="checkbox"
          checked={Boolean(task.isDone)}
          onChange={() => onToggle(task.id)}
          aria-label={`Mark ${task.title} as ${
            task.isDone ? "incomplete" : "complete"
          }`}
          className="peer sr-only"
        />

        <span
          aria-hidden="true"
          className={`flex h-6 w-6 items-center justify-center rounded-md border-2 transition-colors duration-150
            ${
              task.isDone
                ? "border-blue-500 bg-blue-500 text-white"
                : isDarkMode
                  ? "border-slate-500 bg-slate-900 text-transparent"
                  : "border-slate-400 bg-white text-transparent"
            }
            peer-focus-visible:outline-none
            peer-focus-visible:ring-2
            peer-focus-visible:ring-blue-500
            peer-focus-visible:ring-offset-2
            ${
              isDarkMode
                ? "peer-focus-visible:ring-offset-slate-800"
                : "peer-focus-visible:ring-offset-white"
            }
            peer-checked:border-blue-500
            peer-checked:bg-blue-500
            peer-checked:text-white`}
        >
          {task.isDone && (
            <svg
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              className="h-4 w-4"
            >
              <path
                d="m4 10 4 4 8-8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          )}
        </span>
      </label>

      {/* Task details */}
      {isEditing ? (
        <div className="flex min-w-0 flex-1 flex-wrap items-center gap-3">
          <input
            type="text"
            value={editTitle}
            onChange={(event) =>
              setEditTitle(event.target.value)
            }
            aria-label="Edit task title"
            className={`min-w-0 flex-1 rounded-lg border px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 ${inputStyle}`}
          />

          <select
            value={editPriority}
            onChange={(event) =>
              setEditPriority(event.target.value)
            }
            aria-label="Edit task priority"
            className={`rounded-lg border px-3 py-2 outline-none focus:border-blue-500 ${inputStyle}`}
          >
            <option value="HIGH">High</option>
            <option value="MEDIUM">Medium</option>
            <option value="LOW">Low</option>
          </select>
        </div>
      ) : (
        <div className="min-w-0 flex-1">
          <h3 className={`break-words font-medium ${titleStyle}`}>
            {task.title}
          </h3>

          <p
            className={`mt-2 flex items-center gap-2 text-sm ${
              isDarkMode ? "text-slate-300" : "text-slate-600"
            }`}
          >
            <span
              className={`h-2.5 w-2.5 shrink-0 rounded-full ${
                priorityStyles[task.priority] || "bg-slate-400"
              }`}
            />
            <span>Priority: {task.priority || "MEDIUM"}</span>
          </p>
        </div>
      )}

      {/* Action buttons */}
      <div className="ml-auto flex shrink-0 items-center gap-2">
        {isEditing ? (
          <>
            <button
              type="button"
              onClick={handleSave}
              className="rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-500"
            >
              Save
            </button>

            <button
              type="button"
              onClick={handleCancel}
              className={`rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                isDarkMode
                  ? "bg-slate-700 text-slate-200 hover:bg-slate-600"
                  : "bg-slate-200 text-slate-700 hover:bg-slate-300"
              }`}
            >
              Cancel
            </button>
          </>
        ) : (
          <>
            <button
              type="button"
              onClick={() => setIsEditing(true)}
              className="rounded-xl bg-blue-500/20 px-4 py-2.5 text-sm font-semibold text-blue-500 transition hover:bg-blue-500/30 dark:text-blue-300"
            >
              Edit
            </button>

            <button
              type="button"
              onClick={() => onDelete(task.id)}
              className="rounded-xl bg-red-500/15 px-4 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-500/25 dark:text-red-300"
            >
              Delete
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default TaskItem;