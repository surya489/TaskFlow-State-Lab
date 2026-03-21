import TaskInput from "@/components/TaskInput";
import TaskList from "@/components/TaskList";
import FilterTabs from "@/components/FilterTabs";

export default function Home() {
  return (
    <main className="max-w-xl mx-auto mt-10 p-4">
      <h1 className="text-2xl font-bold mb-4">
        TaskFlow State Lab
      </h1>

      <TaskInput />
      <FilterTabs />
      <TaskList />
    </main>
  );
}