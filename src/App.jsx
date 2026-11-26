
import { useState } from 'react'

import TodoForm from './components/TodoForm'
import TodoList from './components/TodoList'
import TodoFooter from './components/TodoFooter'

import { PRIORITY_ORDER } from './constants/taskPriority'

function App() {
  const [tasks, setTasks] = useState([])
  const [filter, setFilter] = useState('all')

  // Add task
const addTask = (title, caption, priority) => {
  const newTask = {
    id: crypto.randomUUID(),
    title,
    caption,
    priority,
    completed: false,
  }

  setTasks((prevTasks) => [...prevTasks, newTask])
}

  // Toggle completion
  const toggleTask = (id) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    )
  }

  // Delete task
  const deleteTask = (id) => {
    setTasks((prevTasks) =>
      prevTasks.filter((task) => task.id !== id)
    )
  }

  // Update task title
  const updateTask = (id, newTitle) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id
          ? { ...task, title: newTitle }
          : task
      )
    )
  }

  // Clear completed tasks
  const clearCompleted = () => {
    setTasks((prevTasks) =>
      prevTasks.filter((task) => !task.completed)
    )
  }

  // Remaining tasks
  const remainingCount = tasks.filter(
    (task) => !task.completed
  ).length

  // Check completed tasks
  const hasCompleted = tasks.some(
    (task) => task.completed
  )

  // Filter tasks
  const filteredTasks = tasks.filter((task) => {
    if (filter === 'active') return !task.completed
    if (filter === 'done') return task.completed

    return true
  })

  // Sort by priority
  const sortedTasks = [...filteredTasks].sort(
    (a, b) =>
      PRIORITY_ORDER[b.priority] - PRIORITY_ORDER[a.priority]
  )


return (
  <main className="relative min-h-screen overflow-hidden bg-[#080D1A] px-4 py-12 text-slate-100">

    {/* Background lighting */}
    <div className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-blue-600/20 blur-[120px]" />
    <div className="pointer-events-none absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-purple-600/15 blur-[120px]" />

    <div className="relative mx-auto max-w-2xl">

      {/* Header */}
      <header className="mb-10 text-center">
        <p className="mb-3 text-sm font-medium uppercase tracking-[0.3em] text-blue-400">
          Your productivity space
        </p>

        <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
          My Todos<span className="text-blue-500">.</span>
        </h1>

        <p className="mt-3 text-sm text-slate-400">
          Organize your day, one task at a time.
        </p>
      </header>

      {/* Main glass container */}
      <div className="rounded-3xl border border-white/10 bg-white/[0.05] p-5 shadow-2xl shadow-black/30 backdrop-blur-2xl sm:p-8">

        <TodoForm onAddTask={addTask} />

        <TodoList
          tasks={sortedTasks}
          onToggleTask={toggleTask}
          onDeleteTask={deleteTask}
          onUpdateTask={updateTask}
        />

        <TodoFooter
          filter={filter}
          onFilterChange={setFilter}
          remainingCount={remainingCount}
          onClearCompleted={clearCompleted}
          hasCompleted={hasCompleted}
        />

      </div>

      <p className="mt-8 text-center text-xs text-slate-500">
        Stay focused. Keep making progress.
      </p>

    </div>
  </main>
)

}

export default App
