# task-maker

A simple full-stack task management app built to practice Node.js, Next.js API Routes, and MySQL. Create, read, update, and delete tasks — all persisted in a real database.

## Tech Stack

- **Next.js 15** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Node.js** (via Next.js API Routes)
- **MySQL** with `mysql2`

## Features

- Add a task with a name and details
- View all tasks on the home page
- Read more — view full task details on a separate page
- Edit — update the task name and details
- Delete — remove a task instantly
- All data is stored and persisted in a MySQL database

## Project Structure

```
src/
└── app/
    ├── page.tsx              # Home page — task form + task list
    ├── read/
    │   └── page.tsx          # Read more page — view task details
    ├── edit/
    │   └── page.tsx          # Edit page — update task
    ├── api/
    │   └── tasks/
    │       └── route.ts      # API routes — GET, POST, PUT, DELETE
    └── lib/
        └── db.ts             # MySQL connection pool
```

## Getting Started

### 1. Clone the repo

```bash
git clone https://github.com/your-username/task-maker.git
cd task-maker
```

### 2. Install dependencies

```bash
npm install
```

### 3. Setup MySQL

Make sure MySQL is running, then create the database and table:

```sql
CREATE DATABASE taskmaker;
USE taskmaker;

CREATE TABLE tasks (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  details TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### 4. Create a `.env.local` file in the project root

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=taskmaker
```

### 5. Run the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## API Routes

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/tasks` | Get all tasks |
| GET | `/api/tasks?name=taskname` | Get a single task by name |
| POST | `/api/tasks` | Create a new task |
| PUT | `/api/tasks` | Update a task by id |
| DELETE | `/api/tasks?id=1` | Delete a task by id |

## Purpose

This project was built as a hands-on way to practice backend concepts like REST APIs, database queries, and file system operations using real tools — Node.js, MySQL, and Next.js API Routes.