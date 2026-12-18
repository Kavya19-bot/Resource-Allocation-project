export default function StatCard({
  label,
  value,
  detail,
  icon
}) {
  return (
    <div className="bg-white p-6 rounded-2xl border border-violet-100 shadow-sm">

      <div className="flex justify-between items-center">
        <p className="text-sm text-gray-500">
          {label}
        </p>

        <span className="text-2xl text-violet-700">
          {icon}
        </span>
      </div>

      <h2 className="text-3xl font-bold mt-4">
        {value}
      </h2>

      <p className="text-xs text-gray-400 mt-2">
        {detail}
      </p>

    </div>
  );
}