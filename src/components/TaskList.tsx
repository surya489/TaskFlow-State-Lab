import TaskItem from "./TaskItem";

export default function TaskList() {
  const dummyTasks = [
    { id: "1", title: "Learn Zustand" },
    { id: "2", title: "Learn Redux" },
  ];

  return (
    <div>
      {dummyTasks.map((task) => (
        <TaskItem key={task.id} title={task.title} />
      ))}
    </div>
  );
}