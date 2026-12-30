
export default function StatCard({
  title,
  count,
  icon,
  color
}) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">

      <div className="flex justify-between items-center">

        <div>
          <p className="text-gray-500 text-sm">
            {title}
          </p>

          <h3 className="text-3xl font-bold mt-2">
            {count}
          </h3>
        </div>

        <div className={`p-4 rounded-xl ${color}`}>
          {icon}
        </div>

      </div>

    </div>
  );
}
