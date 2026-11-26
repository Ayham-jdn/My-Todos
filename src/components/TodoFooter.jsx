
function TodoFooter({
  filter,
  onFilterChange,
  remainingCount,
  onClearCompleted,
  hasCompleted,
}) {
  const filters = ['all', 'active', 'done']


return (
  <footer className="mt-8 border-t border-white/10 pt-5">
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

      {/* Remaining tasks */}
      <p className="text-sm text-slate-400">
        <span className="font-semibold text-blue-400">
          {remainingCount}
        </span>{' '}
        {remainingCount === 1 ? 'task' : 'tasks'} left
      </p>

      {/* Filters */}
      <div className="flex w-fit gap-1 rounded-xl border border-white/10 bg-white/[0.04] p-1">
        {filters.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => onFilterChange(item)}
            aria-pressed={filter === item}
            className={`rounded-lg px-3 py-2 text-sm capitalize transition-all duration-200 ${
              filter === item
                ? 'bg-blue-500/20 font-semibold text-blue-400 shadow-sm'
                : 'text-slate-400 hover:bg-white/[0.06] hover:text-white'
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      {/* Clear completed */}
      <button
        type="button"
        onClick={onClearCompleted}
        disabled={!hasCompleted}
        className="text-left text-sm font-medium text-red-400/80 transition hover:text-red-300 disabled:cursor-not-allowed disabled:opacity-30"
      >
        Clear completed
      </button>

    </div>
  </footer>
)

}

export default TodoFooter
