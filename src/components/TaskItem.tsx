import { useTaskStore } from "@/store/zustand/useTaskStore";

export default function TaskItem({ task }: any) {
  const toggleTask = useTaskStore((state) => state.toggleTask);
  const deleteTask = useTaskStore((state) => state.deleteTask);

  return (
    <div className="flex justify-between items-center border p-2 rounded mb-2">
      <div className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => toggleTask(task.id)}
        />
        <span
          className={task.completed ? "line-through text-gray-400" : ""}
        >
          {task.title}
        </span>
      </div>

      <button
        onClick={() => deleteTask(task.id)}
        className="text-red-500"
      >
        Delete
      </button>
    </div>
  );
}