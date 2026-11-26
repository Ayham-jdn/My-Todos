
import { PRIORITY_ORDER } from './constants/taskPriority'

// Filter tasks
const filteredTasks = tasks.filter((task) => {
  if (filter === 'active') return !task.completed
  if (filter === 'done') return task.completed
  return true
})

// Sort by priority (highest first)
const sortedTasks = [...filteredTasks].sort(
  (a, b) => PRIORITY_ORDER[b.priority] - PRIORITY_ORDER[a.priority]
)
