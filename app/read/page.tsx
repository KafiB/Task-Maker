"use client";

import { useEffect, useState, Suspense, JSX } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";

interface Task {
  id: number;
  name: string;
  details: string;
}

function ReadContent(): JSX.Element {
  const params = useSearchParams();
  const name = params.get("name") ?? "";

  const [task, setTask] = useState<Task | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    const fetchTask = async (): Promise<void> => {
      try {
        const res = await fetch(`/api/tasks?name=${encodeURIComponent(name)}`);
        if (!res.ok) throw new Error("Task not found");
        const data: Task = await res.json();
        setTask(data);
      } catch (err) {
        setError("Could not load task.");
      } finally {
        setLoading(false);
      }
    };

    if (name) fetchTask();
  }, [name]);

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

        {loading && (
          <p className="text-zinc-500 text-sm">Loading task...</p>
        )}

        {error && (
          <p className="text-red-400 text-sm">{error}</p>
        )}

        {task && (
          <>
            <span className="inline-block text-xs px-2.5 py-1 rounded-full bg-lime-400/10 text-lime-400 border border-lime-400/20 mb-6 uppercase tracking-widest">
              Task Details
            </span>

            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8">
              <h1 className="text-3xl font-bold text-white leading-snug mb-6">
                {task.name}
              </h1>

              <div className="border-t border-zinc-800 pt-6">
                <p className="text-xs text-zinc-500 uppercase tracking-widest mb-3">
                  Details
                </p>
                <p className="text-zinc-300 text-base leading-relaxed">
                  {task.details}
                </p>
              </div>
            </div>
          </>
        )}

      </div>
    </main>
  );
}

export default function ReadPage(): JSX.Element {
  return (
    <Suspense fallback={<div className="min-h-screen bg-zinc-950 text-zinc-500 flex items-center justify-center font-mono text-sm">Loading...</div>}>
      <ReadContent />
    </Suspense>
  );
}