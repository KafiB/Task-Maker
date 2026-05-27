"use client";

import { useState, useEffect, Suspense, JSX } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";

interface Task {
  id: number;
  name: string;
  details: string;
}

function EditContent(): JSX.Element {
  const params = useSearchParams();
  const router = useRouter();

  const id = Number(params.get("id"));

  const [taskName, setTaskName] = useState<string>("");
  const [taskDetails, setTaskDetails] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(true);
  const [saving, setSaving] = useState<boolean>(false);
  const [error, setError] = useState<string>("");

  // Load the task from the API using the id
  useEffect(() => {
    const fetchTask = async (): Promise<void> => {
      try {
        const name = params.get("name") ?? "";
        const res = await fetch(`/api/tasks?name=${encodeURIComponent(name)}`);
        if (!res.ok) throw new Error("Task not found");
        const data: Task = await res.json();
        setTaskName(data.name);
        setTaskDetails(data.details);
      } catch (err) {
        setError("Could not load task.");
      } finally {
        setLoading(false);
      }
    };

    fetchTask();
  }, []);

  const handleUpdate = async (e: React.FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault();
    if (!taskName.trim() || !taskDetails.trim()) return;

    setSaving(true);
    setError("");

    try {
      const res = await fetch("/api/tasks", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, name: taskName, details: taskDetails }),
      });

      if (!res.ok) throw new Error("Failed to update");

      // Go back to home after saving
      router.push("/");
    } catch (err) {
      setError("Could not save changes. Please try again.");
      setSaving(false);
    }
  };

  return (
    <main className="min-h-screen bg-zinc-950 text-white font-mono px-4 py-10">
      <div className="max-w-2xl mx-auto">

        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs text-zinc-500 hover:text-lime-400 transition-colors mb-10 group"
        >
          <span className="group-hover:-translate-x-0.5 transition-transform">←</span>
          back to tasks
        </Link>

        <div className="mb-8">
          <span className="inline-block text-xs px-2.5 py-1 rounded-full bg-amber-400/10 text-amber-400 border border-amber-400/20 mb-4 uppercase tracking-widest">
            Edit Task
          </span>
          <h1 className="text-3xl font-bold text-white">Update your task</h1>
          <p className="text-zinc-500 text-sm mt-1">
            Rename or update the details and save.
          </p>
        </div>

        {loading ? (
          <p className="text-zinc-500 text-sm">Loading task...</p>
        ) : (
          <form
            onSubmit={handleUpdate}
            className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 space-y-5"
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
                className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-4 py-2.5 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-amber-400 transition-colors"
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
                className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-4 py-2.5 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-amber-400 transition-colors"
              />
            </div>

            {error && <p className="text-red-400 text-xs">{error}</p>}

            <button
              type="submit"
              disabled={saving}
              className={`w-full font-bold py-2.5 rounded-lg text-sm transition-all tracking-wide ${
                saving
                  ? "bg-lime-400 text-zinc-950 cursor-not-allowed"
                  : "bg-amber-400 hover:bg-amber-300 text-zinc-950"
              }`}
            >
              {saving ? "✓ SAVING..." : "SAVE CHANGES"}
            </button>
          </form>
        )}

      </div>
    </main>
  );
}

export default function EditPage(): JSX.Element {
  return (
    <Suspense fallback={<div className="min-h-screen bg-zinc-950 text-zinc-500 flex items-center justify-center font-mono text-sm">Loading...</div>}>
      <EditContent />
    </Suspense>
  );
}