'use client';

import { useTaskStore } from "@/store/zustand/useTaskStore";

export default function FilterTabs() {
  const { filter, setFilter } = useTaskStore();

  return (
    <div className="flex gap-2 mb-4">
      {["all", "completed", "pending"].map((f) => (
        <button
          key={f}
          onClick={() => setFilter(f as any)}
          className={`border px-3 py-1 rounded ${
            filter === f ? "bg-black text-white" : ""
          }`}
        >
          {f}
        </button>
      ))}
    </div>
  );
}