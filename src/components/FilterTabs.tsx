export default function FilterTabs() {
  return (
    <div className="flex gap-2 mb-4">
      <button className="border px-3 py-1 rounded">All</button>
      <button className="border px-3 py-1 rounded">Completed</button>
      <button className="border px-3 py-1 rounded">Pending</button>
    </div>
  );
}