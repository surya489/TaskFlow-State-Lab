type Props = {
  title: string;
};

export default function TaskItem({ title }: Props) {
  return (
    <div className="flex justify-between items-center border p-2 rounded mb-2">
      <span>{title}</span>
      <button className="text-red-500">Delete</button>
    </div>
  );
}