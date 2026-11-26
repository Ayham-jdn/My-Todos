
import { useState } from 'react'
import { PRIORITY_COLORS } from '../constants/taskPriority'

function TodoItem({
  task,
  onToggleTask,
  onDeleteTask,
  onUpdateTask,
}) {
  const [isEditing, setIsEditing] = useState(false)
  const [editTitle, setEditTitle] = useState(task.title)

  const handleSave = () => {
    const trimmedTitle = editTitle.trim()

    if (!trimmedTitle) {
      setEditTitle(task.title)
      setIsEditing(false)
      return
    }

    onUpdateTask(task.id, trimmedTitle)
    setIsEditing(false)
  }

  const handleCancel = () => {
    setEditTitle(task.title)
    setIsEditing(false)
  }

  const handleKeyDown = (event) => {
    if (event.key === 'Enter') {
      event.preventDefault()
      handleSave()
    }

    if (event.key === 'Escape') {
      handleCancel()
    }
  }

  return (
    <li className="group flex items-start justify-between gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4 transition-all duration-200 hover:border-blue-400/30 hover:bg-white/[0.07] hover:shadow-lg hover:shadow-blue-950/20">

      <div className="flex min-w-0 flex-1 items-start gap-3">

        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggleTask(task.id)}
          aria-label={`Mark ${task.title} as ${
            task.completed ? 'active' : 'done'
          }`}
          className="mt-1 h-5 w-5 shrink-0 cursor-pointer accent-blue-500"
        />

        <div className="min-w-0 flex-1">

          {isEditing ? (
            <input
              type="text"
              value={editTitle}
              onChange={(event) => setEditTitle(event.target.value)}
              onKeyDown={handleKeyDown}
              autoFocus
              aria-label="Edit task"
              className="w-full rounded-lg border border-blue-400/40 bg-slate-900/80 px-3 py-2 text-sm text-white outline-none focus:ring-2 focus:ring-blue-500/30"
            />
          ) : (
            <div
              onDoubleClick={() => {
                setEditTitle(task.title)
                setIsEditing(true)
              }}
              title="Double-click to edit"
              className="cursor-text"
            >
              <h3
                className={`break-words font-medium transition-colors ${
                  task.completed
                    ? 'text-slate-500 line-through'
                    : 'text-slate-100'
                }`}
              >
                {task.title}
              </h3>

              {task.caption && (
                <p className="mt-1 break-words text-sm leading-relaxed text-slate-400">
                  {task.caption}
                </p>
              )}
            </div>
          )}

          <div className="mt-3">
            <span
              className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold capitalize ring-1 ring-inset ${
                task.priority === 'high'
                  ? 'bg-red-500/10 text-red-400 ring-red-400/20'
                  : task.priority === 'low'
                    ? 'bg-green-500/10 text-green-400 ring-green-400/20'
                    : 'bg-yellow-500/10 text-yellow-400 ring-yellow-400/20'
              }`}
            >
              {task.priority ?? 'intermediate'}
            </span>
          </div>

        </div>
      </div>

      {isEditing ? (
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={handleSave}
            className="rounded-lg bg-green-500/10 px-3 py-2 text-xs font-medium text-green-400 transition hover:bg-green-500/20"
          >
            Save
          </button>

          <button
            type="button"
            onClick={handleCancel}
            className="rounded-lg bg-white/5 px-3 py-2 text-xs font-medium text-slate-400 transition hover:bg-white/10 hover:text-white"
          >
            Cancel
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => onDeleteTask(task.id)}
          aria-label={`Delete ${task.title}`}
          className="shrink-0 rounded-lg px-3 py-2 text-xs font-medium text-slate-500 transition hover:bg-red-500/10 hover:text-red-400"
        >
          Delete
        </button>
      )}

    </li>
  )
}

export default TodoItem
