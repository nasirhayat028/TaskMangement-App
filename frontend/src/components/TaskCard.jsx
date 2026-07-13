const TaskCard = ({ task, onToggleComplete, onDelete }) => {
  const isCompleted = task.status === 'completed';

  return (
    <article className="rounded-3xl border border-[#C2CBD3] bg-white/90 p-5 shadow-[0_20px_60px_rgba(49,56,81,0.08)]">
      <div className="mb-3 flex items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold text-[#313851]">{task.title}</h3>
          <p className="mt-1 text-sm text-[#313851]/70">{task.description || 'No additional notes.'}</p>
        </div>
        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] ${
            isCompleted
              ? 'bg-[#313851] text-[#F6F3ED]'
              : 'bg-[#F6F3ED] text-[#313851]'
          }`}
        >
          {isCompleted ? 'Completed' : 'Pending'}
        </span>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <p className="text-xs text-[#313851]/60">
          Created {new Date(task.createdAt).toLocaleDateString()}
        </p>
        <div className="flex gap-2">
          <button
            onClick={() => onToggleComplete(task)}
            className="rounded-full border border-[#C2CBD3] px-3 py-2 text-sm font-semibold text-[#313851] transition hover:bg-[#F6F3ED]"
          >
            {isCompleted ? 'Reopen' : 'Complete'}
          </button>
          <button
            onClick={() => onDelete(task._id)}
            className="rounded-full bg-[#313851] px-3 py-2 text-sm font-semibold text-[#F6F3ED] transition hover:opacity-90"
          >
            Delete
          </button>
        </div>
      </div>
    </article>
  );
};

export default TaskCard;
