
import {
  LayoutDashboard,
  ListTodo,
  CheckCircle,
  Clock,
  Settings,
  LogOut
} from "lucide-react";

export default function Sidebar({
  onLogout,
  activeView,
  onNavigate
}) {
  const menuItems = [
    {
      id: "dashboard",
      label: "Dashboard",
      icon: LayoutDashboard
    },
    {
      id: "all",
      label: "All Tasks",
      icon: ListTodo
    },
    {
      id: "completed",
      label: "Completed",
      icon: CheckCircle
    },
    {
      id: "pending",
      label: "Pending",
      icon: Clock
    },
    {
      id: "settings",
      label: "Settings",
      icon: Settings
    }
  ];

  return (
    <aside className="w-64 min-h-screen bg-slate-900 text-white p-6">
      <h1 className="text-2xl font-bold mb-10">
        Task<span className="text-blue-400">Flow</span>
      </h1>

      <nav className="space-y-3">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeView === item.id;

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className={`w-full flex items-center gap-3 p-3 rounded-lg text-left transition ${
                isActive
                  ? "bg-blue-600"
                  : "hover:bg-slate-700"
              }`}
            >
              <Icon size={20} />
              {item.label}
            </button>
          );
        })}
      </nav>

      <div className="mt-20">
        <button
          type="button"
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
