"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

interface Task {
  id: number;
  name: string;
  details: string;
}

export default function Home() {
  const [taskName, setTaskName] = useState<string>("");
  const [taskDetails, setTaskDetails] = useState<string>("");
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    const fetchTasks = async (): Promise<void> => {
      try {
        const res = await fetch("/api/tasks");
        const data = await res.json();

        // Make sure we always set an array
        setTasks(Array.isArray(data) ? data : []);
      } catch (err) {
        setError("Failed to load tasks.");
      } finally {
        setLoading(false);
      }
    };

    fetchTasks();
  }, []);

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ): Promise<void> => {
    e.preventDefault();
    if (!taskName.trim() || !taskDetails.trim()) return;

    setSubmitting(true);
    setError("");

    try {
      const res = await fetch("/api/tasks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: taskName, details: taskDetails }),
      });

      if (!res.ok) throw new Error("Failed to save task");

      const newTask: Task = await res.json();
      setTasks((prev) => [newTask, ...prev]);
      setTaskName("");
      setTaskDetails("");
    } catch (err) {
      setError("Could not save task. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: number): Promise<void> => {
    try {
      const res = await fetch(`/api/tasks?id=${id}`, {
        method: "DELETE",
      });

      if (!res.ok) throw new Error("Failed to delete");

      setTasks((prev) => prev.filter((task) => task.id !== id));
    } catch (err) {
      setError("Could not delete task. Please try again.");
    }
  };

  return (
    <main className="min-h-screen bg-zinc-950 text-white font-mono px-4 py-10">
      <div className="max-w-2xl mx-auto">

        {/* Header */}
        <div className="mb-10">
          <h1 className="text-4xl font-bold tracking-tight text-lime-400">
            task-maker
          </h1>
          <p className="text-zinc-500 text-sm mt-1">
            practice node.js, one task at a time
          </p>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 mb-10 space-y-4"
        >
          <div>
            <label className="block text-xs text-zinc-400 mb-1 uppercase tracking-widest">
              Task Name
            </label>
            <input
              type="text"
              value={taskName}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setTaskName(e.target.value)
              }
              placeholder="e.g. Build a REST API"
              className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-4 py-2.5 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-lime-500 transition-colors"
            />
          </div>

          <div>
            <label className="block text-xs text-zinc-400 mb-1 uppercase tracking-widest">
              Task Details
            </label>
            <input
              type="text"
              value={taskDetails}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setTaskDetails(e.target.value)
              }
              placeholder="e.g. Create endpoints for CRUD operations"
              className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-4 py-2.5 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-lime-500 transition-colors"
            />
          </div>

          {error && <p className="text-red-400 text-xs">{error}</p>}

          <button
            type="submit"
            disabled={submitting}
            className={`w-full font-bold py-2.5 rounded-lg text-sm transition-colors tracking-wide ${
              submitting
                ? "bg-lime-600 text-zinc-950 cursor-not-allowed"
                : "bg-lime-400 hover:bg-lime-300 text-zinc-950"
            }`}
          >
            {submitting ? "SAVING..." : "+ ADD TASK"}
          </button>
        </form>

        {/* Task List */}
        {loading ? (
          <div className="text-center text-zinc-600 text-sm py-10 border border-dashed border-zinc-800 rounded-xl">
            Loading tasks...
          </div>
        ) : tasks.length === 0 ? (
          <div className="text-center text-zinc-600 text-sm py-10 border border-dashed border-zinc-800 rounded-xl">
            No tasks yet. Add one above ↑
          </div>
        ) : (
          <div className="space-y-3">
            <p className="text-xs text-zinc-500 uppercase tracking-widest mb-4">
              {tasks.length} task{tasks.length > 1 ? "s" : ""}
            </p>
            {tasks.map((task: Task) => (
              <div
                key={task.id}
                className="bg-zinc-900 border border-zinc-800 rounded-xl px-5 py-4 flex items-center justify-between group hover:border-zinc-700 transition-colors"
              >
                <div className="flex-1 min-w-0 mr-4">
                  <p className="text-white font-semibold truncate">{task.name}</p>
                  <p className="text-zinc-500 text-xs truncate mt-0.5">
                    {task.details}
                  </p>
                </div>

                <div className="flex gap-2 shrink-0">
                  <Link
                    href={{
                      pathname: "/read",
                      query: { name: task.name, details: task.details },
                    }}
                    className="text-xs px-3 py-1.5 rounded-lg bg-zinc-800 text-zinc-300 hover:bg-zinc-700 hover:text-white transition-colors border border-zinc-700"
                  >
                    read more
                  </Link>
                  <Link
                    href={{
                      pathname: "/edit",
                      query: { id: task.id, name: task.name, details: task.details },
                    }}
                    className="text-xs px-3 py-1.5 rounded-lg bg-lime-400 text-zinc-950 font-semibold hover:bg-lime-300 transition-colors"
                  >
                    edit
                  </Link>
                  <button
                    onClick={() => handleDelete(task.id)}
                    className="text-xs px-3 py-1.5 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white transition-colors border border-red-500/20"
                  >
                    delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}