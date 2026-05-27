import { NextResponse } from "next/server";
import db from "@/app/lib/db";

// GET — if ?name= is passed return that one task, otherwise return all tasks
export async function GET(request: Request): Promise<NextResponse> {
  try {
    const { searchParams } = new URL(request.url);
    const name = searchParams.get("name");

    if (name) {
      const [rows] = await db.query("SELECT * FROM tasks WHERE name = ?", [name]);
      const tasks = rows as any[];

      if (tasks.length === 0) {
        return NextResponse.json({ error: "Task not found" }, { status: 404 });
      }

      return NextResponse.json(tasks[0]);
    }

    const [rows] = await db.query("SELECT * FROM tasks ORDER BY created_at DESC");
    return NextResponse.json(rows);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch tasks" }, { status: 500 });
  }
}

// POST — insert a new task into the database
export async function POST(request: Request): Promise<NextResponse> {
  try {
    const body = await request.json();
    const { name, details }: { name: string; details: string } = body;

    if (!name?.trim() || !details?.trim()) {
      return NextResponse.json({ error: "Name and details are required" }, { status: 400 });
    }

    const [result] = await db.query(
      "INSERT INTO tasks (name, details) VALUES (?, ?)",
      [name.trim(), details.trim()]
    );

    const insertResult = result as any;

    const newTask = {
      id: insertResult.insertId,
      name: name.trim(),
      details: details.trim(),
    };

    return NextResponse.json(newTask, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "Failed to create task" }, { status: 500 });
  }
}

// PUT — update an existing task by id
export async function PUT(request: Request): Promise<NextResponse> {
  try {
    const body = await request.json();
    const { id, name, details }: { id: number; name: string; details: string } = body;

    if (!name?.trim() || !details?.trim()) {
      return NextResponse.json({ error: "Name and details are required" }, { status: 400 });
    }

    await db.query(
      "UPDATE tasks SET name = ?, details = ? WHERE id = ?",
      [name.trim(), details.trim(), id]
    );

    return NextResponse.json({ id, name: name.trim(), details: details.trim() });
  } catch (error) {
    return NextResponse.json({ error: "Failed to update task" }, { status: 500 });
  }
}

// DELETE — remove a task by id
export async function DELETE(request: Request): Promise<NextResponse> {
  try {
    const { searchParams } = new URL(request.url);
    const id = Number(searchParams.get("id"));

    if (!id) {
      return NextResponse.json({ error: "ID is required" }, { status: 400 });
    }

    await db.query("DELETE FROM tasks WHERE id = ?", [id]);

    return NextResponse.json({ message: "Task deleted" });
  } catch (error) {
    return NextResponse.json({ error: "Failed to delete task" }, { status: 500 });
  }
}