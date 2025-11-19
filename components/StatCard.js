export default function StatCard({ title, value }) {
  return (
    <div className="p-4 rounded-xl bg-white shadow">
      <div className="text-sm text-gray-500">{title}</div>
      <div className="text-2xl font-bold">{value}</div>
    </div>
  );
}
