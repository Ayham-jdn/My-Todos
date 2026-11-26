
import { useState } from 'react'
import { PRIORITIES } from '../constants/taskPriority'

function TodoForm({ onAddTask }) {
  const [title, setTitle] = useState('')
  const [priority, setPriority] = useState('intermediate')
  const [caption, setCaption] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()

    const trimmedTitle = title.trim()

    if (!trimmedTitle) return

   onAddTask(trimmedTitle, caption.trim(), priority)
   setCaption('')

    setTitle('')
    setPriority('intermediate')
  }


return (
  <form
    onSubmit={handleSubmit}
    className="mb-6 flex flex-col gap-3"
  >
    {/* Task title */}
    <input
      type="text"
      value={title}
      onChange={(e) => setTitle(e.target.value)}
      placeholder="What needs to be done?"
      className="w-full rounded-xl border border-white/10 bg-slate-900/60 px-4 py-3 text-sm text-white placeholder:text-slate-500 outline-none transition focus:border-blue-400/50 focus:ring-2 focus:ring-blue-500/20"
    />

    {/* Optional caption */}
    <textarea
      value={caption}
      onChange={(e) => setCaption(e.target.value)}
      placeholder="Add a caption (optional)"
      rows={2}
      className="w-full resize-none rounded-xl border border-white/10 bg-slate-900/60 px-4 py-3 text-sm text-white placeholder:text-slate-500 outline-none transition focus:border-blue-400/50 focus:ring-2 focus:ring-blue-500/20"
    />

    {/* Priority and Add button */}
    <div className="flex flex-col gap-3 sm:flex-row">
      <select
        value={priority}
        onChange={(e) => setPriority(e.target.value)}
        aria-label="Task priority"
        className="rounded-xl border border-white/10 bg-slate-900/60 px-4 py-3 text-sm text-slate-200 outline-none transition focus:border-blue-400/50 focus:ring-2 focus:ring-blue-500/20"
      >
        {PRIORITIES.map((item) => (
          <option key={item} value={item} className="bg-slate-900">
            {item.charAt(0).toUpperCase() + item.slice(1)}
          </option>
        ))}
      </select>

      <button
        type="submit"
        disabled={!title.trim()}
        className="flex-1 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-950/30 transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none"
      >
        + Add Task
      </button>
    </div>
  </form>
)

}

export default TodoForm
