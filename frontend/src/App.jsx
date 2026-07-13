import { useEffect, useState } from 'react';
import TaskCard from './components/TaskCard';
import TaskForm from './components/TaskForm';
import api from './lib/api';

function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const loadTasks = async () => {
    try {
      setLoading(true);
      setError('');
      const { data } = await api.get('/api/tasks');
      setTasks(data);
    } catch {
      setError('Unable to load tasks right now.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const handleAddTask = async (taskData) => {
    try {
      setSubmitting(true);
      setError('');
      const { data } = await api.post('/api/tasks', taskData);
      setTasks((current) => [data, ...current]);
    } catch {
      setError('Failed to create the task.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleToggleComplete = async (task) => {
    try {
      const nextStatus = task.status === 'completed' ? 'pending' : 'completed';
      const { data } = await api.put(`/api/tasks/${task._id}`, { ...task, status: nextStatus });
      setTasks((current) => current.map((item) => (item._id === task._id ? data : item)));
    } catch {
      setError('Failed to update the task.');
    }
  };

  const handleDelete = async (taskId) => {
    try {
      await api.delete(`/api/tasks/${taskId}`);
      setTasks((current) => current.filter((task) => task._id !== taskId));
    } catch {
      setError('Failed to delete the task.');
    }
  };

  return (
    <div className="min-h-screen bg-[#F6F3ED] text-[#313851]">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-8 sm:px-6 lg:px-8">
        <header className="rounded-[32px] border border-[#C2CBD3] bg-white/80 p-8 shadow-[0_24px_90px_rgba(49,56,81,0.08)] backdrop-blur">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.35em] text-[#313851]/70">
                Executive Workflow
              </p>
              <h1 className="text-4xl font-semibold sm:text-5xl">Task Management Studio</h1>
              <p className="mt-3 max-w-2xl text-lg text-[#313851]/75">
                Coordinate work with a refined command center built for clarity, speed, and calm execution.
              </p>
            </div>
            <div className="rounded-2xl border border-[#C2CBD3] bg-[#F6F3ED] px-4 py-3">
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#313851]/70">
                Active tasks
              </p>
              <p className="mt-1 text-3xl font-semibold text-[#313851]">
                {tasks.filter((task) => task.status !== 'completed').length}
              </p>
            </div>
          </div>
        </header>

        {error ? (
          <div className="rounded-2xl border border-[#C2CBD3] bg-[#313851] px-4 py-3 text-sm text-[#F6F3ED]">
            {error}
          </div>
        ) : null}

        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <TaskForm onAddTask={handleAddTask} isSubmitting={submitting} />

          <section className="rounded-[32px] border border-[#C2CBD3] bg-white/80 p-6 shadow-[0_24px_90px_rgba(49,56,81,0.08)] backdrop-blur">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-semibold text-[#313851]">Current Board</h2>
                <p className="mt-1 text-sm text-[#313851]/70">
                  A premium overview of your workstream.
                </p>
              </div>
              <div className="rounded-full border border-[#C2CBD3] bg-[#F6F3ED] px-3 py-2 text-sm font-semibold text-[#313851]">
                {tasks.length} tasks
              </div>
            </div>

            {loading ? (
              <div className="flex items-center justify-center rounded-2xl border border-dashed border-[#C2CBD3] bg-[#F6F3ED] p-10 text-[#313851]/70">
                Loading your board...
              </div>
            ) : tasks.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-[#C2CBD3] bg-[#F6F3ED] p-10 text-center text-[#313851]/70">
                No tasks yet. Add your first milestone to begin.
              </div>
            ) : (
              <div className="space-y-4">
                {tasks.map((task) => (
                  <TaskCard
                    key={task._id}
                    task={task}
                    onToggleComplete={handleToggleComplete}
                    onDelete={handleDelete}
                  />
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}

export default App;
