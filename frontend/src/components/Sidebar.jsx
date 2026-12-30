
import {
  LayoutDashboard,
  ListTodo,
  CheckCircle,
  Clock,
  Settings,
  LogOut
} from "lucide-react";

export default function Sidebar({ onLogout }) {
  return (
    <aside className="w-64 min-h-screen bg-slate-900 text-white p-6">
      <h1 className="text-2xl font-bold mb-10">
        Task<span className="text-blue-400">Flow</span>
      </h1>

      <nav className="space-y-3">
        <a
          href="/"
          className="flex items-center gap-3 p-3 rounded-lg bg-blue-600"
        >
          <LayoutDashboard size={20} />
          Dashboard
        </a>

        <a
          href="/tasks"
          className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-700"
        >
          <ListTodo size={20} />
          All Tasks
        </a>

        <a
          href="/completed"
          className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-700"
        >
          <CheckCircle size={20} />
          Completed
        </a>

        <a
          href="/pending"
          className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-700"
        >
          <Clock size={20} />
          Pending
        </a>

        <a
          href="/settings"
          className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-700"
        >
          <Settings size={20} />
          Settings
        </a>
      </nav>

      <div className="mt-20">
        <button
          onClick={onLogout}
          className="flex items-center gap-3 p-3 text-red-400 hover:text-red-300"
        >
          <LogOut size={20} />
          Logout
        </button>
      </div>
    </aside>
  );
}
