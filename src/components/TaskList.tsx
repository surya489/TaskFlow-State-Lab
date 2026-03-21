'use client';

import { useTaskStore } from "@/store/zustand/useTaskStore";
import TaskItem from "./TaskItem";

export default function TaskList() {
  const { tasks, filter } = useTaskStore();

  const filteredTasks = tasks.filter((task) => {
    if (filter === "completed") return task.completed;
    if (filter === "pending") return !task.completed;
    return true;
  });

  return (
    <div>
      {filteredTasks.map((task) => (
        <TaskItem key={task.id} task={task} />
      ))}
    </div>
  );
}