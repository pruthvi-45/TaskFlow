
import { Bell, Search } from "lucide-react";

export default function Header() {
  return (
    <header className="flex justify-between items-center mb-8">

      <div>
        <h2 className="text-2xl font-bold">
          Dashboard
        </h2>

        <p className="text-gray-500">
          Welcome back! Here's your task overview.
        </p>
      </div>

      <div className="flex items-center gap-5">

        <button className="p-3 bg-white rounded-full shadow">
          <Search size={20} />
        </button>

        <button className="p-3 bg-white rounded-full shadow">
          <Bell size={20} />
        </button>

        <div className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">
          P
        </div>

      </div>

    </header>
  );
}
