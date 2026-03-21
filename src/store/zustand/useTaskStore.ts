import { create } from "zustand";

type Task = {
  id: string;
  title: string;
  completed: boolean;
};

type Filter = "all" | "completed" | "pending";

type TaskStore = {
  tasks: Task[];
  filter: Filter;

  addTask: (title: string) => void;
  toggleTask: (id: string) => void;
  deleteTask: (id: string) => void;
  setFilter: (filter: Filter) => void;
};

export const useTaskStore = create<TaskStore>((set) => ({
  tasks: [],
  filter: "all",

  addTask: (title) =>
    set((state) => ({
      tasks: [
        ...state.tasks,
        {
          id: Date.now().toString(),
          title,
          completed: false,
        },
      ],
    })),

  toggleTask: (id) =>
    set((state) => ({
      tasks: state.tasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      ),
    })),

  deleteTask: (id) =>
    set((state) => ({
      tasks: state.tasks.filter((task) => task.id !== id),
    })),

  setFilter: (filter) => set({ filter }),
}));