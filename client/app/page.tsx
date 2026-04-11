"use client";

import { useEffect, useState } from "react";

interface Task {
  id: number;
  title: string;
  description: string;
}

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);

  useEffect(() => {
    const token = localStorage.getItem("token"); // беремо токен з localStorage

    if (!token) {
      console.log("No token found, please login first.");
      return;
    }

    fetch("http://localhost:3001/tasks", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => res.json())
      .then((data: Task[]) => setTasks(data))
      .catch((err) => console.error("Error fetching tasks:", err));
  }, []);

  return (
    <main style={{ padding: "20px" }}>
      <h1>Tasks</h1>
      <ul>
        {tasks.map((t) => (
          <li key={t.id}>
            {t.title} - {t.description}
          </li>
        ))}
      </ul>
    </main>
  );
}