
import TodoItem from './TodoItem'

function TodoList({
  tasks,
  onToggleTask,
  onDeleteTask,
  onUpdateTask,
}) {
  if (tasks.length === 0) {
    return (
      <p className="py-8 text-center text-gray-400">
        No tasks to display.
      </p>
    )
  }

  return (
    <ul className="mt-6 space-y-3">
      {tasks.map((task) => (
        <TodoItem
          key={task.id}
          task={task}
          onToggleTask={onToggleTask}
          onDeleteTask={onDeleteTask}
          onUpdateTask={onUpdateTask}
        />
      ))}
    </ul>
  )
}

export default TodoList
