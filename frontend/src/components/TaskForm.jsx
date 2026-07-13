import { useState } from 'react';

const TaskForm = ({ onAddTask, isSubmitting }) => {
  const [form, setForm] = useState({ title: '', description: '', status: 'pending' });

  const handleSubmit = (event) => {
    event.preventDefault();
    onAddTask(form);
    setForm({ title: '', description: '', status: 'pending' });
  };

  return (
    <form onSubmit={handleSubmit} className="rounded-3xl border border-[#C2CBD3] bg-white/80 p-5 shadow-[0_20px_60px_rgba(49,56,81,0.08)] backdrop-blur">
      <div className="mb-4">
        <label className="mb-2 block text-sm font-semibold uppercase tracking-[0.2em] text-[#313851]">
          Task title
        </label>
        <input
          required
          value={form.title}
          onChange={(event) => setForm({ ...form, title: event.target.value })}
          className="w-full rounded-2xl border border-[#C2CBD3] bg-[#F6F3ED] px-4 py-3 text-sm text-[#313851] outline-none transition focus:border-[#313851]"
          placeholder="Design the release board"
        />
      </div>

      <div className="mb-4">
        <label className="mb-2 block text-sm font-semibold uppercase tracking-[0.2em] text-[#313851]">
          Description
        </label>
        <textarea
          rows="3"
          value={form.description}
          onChange={(event) => setForm({ ...form, description: event.target.value })}
          className="w-full rounded-2xl border border-[#C2CBD3] bg-[#F6F3ED] px-4 py-3 text-sm text-[#313851] outline-none transition focus:border-[#313851]"
          placeholder="Outline the milestones, owner, and launch notes."
        />
      </div>

      <div className="mb-5">
        <label className="mb-2 block text-sm font-semibold uppercase tracking-[0.2em] text-[#313851]">
          Status
        </label>
        <select
          value={form.status}
          onChange={(event) => setForm({ ...form, status: event.target.value })}
          className="w-full rounded-2xl border border-[#C2CBD3] bg-[#F6F3ED] px-4 py-3 text-sm text-[#313851] outline-none transition focus:border-[#313851]"
        >
          <option value="pending">Pending</option>
          <option value="completed">Completed</option>
        </select>
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full rounded-2xl bg-[#313851] px-4 py-3 text-sm font-semibold text-[#F6F3ED] transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-70"
      >
        {isSubmitting ? 'Saving...' : 'Add Task'}
      </button>
    </form>
  );
};

export default TaskForm;
