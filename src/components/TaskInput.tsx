export default function TaskInput() {
  return (
    <div className="flex gap-2 mb-4">
      <input
        type="text"
        placeholder="Enter task..."
        className="border p-2 flex-1 rounded"
      />
      <button className="bg-blue-500 text-white px-4 rounded">
        Add
      </button>
    </div>
  );
}