
import { useEffect, useState } from "react";
import {
  ListTodo,
  Clock,
  CheckCircle,
  Activity,
  Plus,
  RefreshCw,
  User,
  Save
} from "lucide-react";

import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import StatCard from "../components/StatCard";
import TaskCard from "../components/TaskCard";

import {
  getTasks,
  createTask,
  deleteTask,
  updateProfile
} from "../services/api";

export default function Dashboard({ user, onLogout, onUserUpdate }) {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activeView, setActiveView] = useState("dashboard");
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);

  const [profileName, setProfileName] = useState(user?.name || "");
  const [profileSaving, setProfileSaving] = useState(false);
  const [profileMessage, setProfileMessage] = useState("");
  const [profileError, setProfileError] = useState("");

  const [newTask, setNewTask] = useState({
    title: "",
    description: "",
    priority: "Medium",
    status: "Pending",
    dueDate: ""
  });

  const formatTask = (task) => ({
    ...task,
    id: task._id,
    dueDateInput: task.dueDate
      ? new Date(task.dueDate).toISOString().slice(0, 10)
      : "",
    dueDate: task.dueDate
      ? new Date(task.dueDate).toLocaleDateString()
      : "No due date"
  });

  const fetchTasks = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getTasks();
      const taskData = response.data.tasks || response.data;

      setTasks(taskData.map(formatTask));
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to load tasks. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleAddTask = async (e) => {
    e.preventDefault();

    if (!newTask.title.trim()) {
      setError("Please enter a task title.");
      return;
    }

    try {
      setSaving(true);
      setError("");

      const response = await createTask({
        ...newTask,
        title: newTask.title.trim(),
        description: newTask.description.trim()
      });

      const savedTask = response.data.task || response.data;

      setTasks((previousTasks) => [
        formatTask(savedTask),
        ...previousTasks
      ]);

      setNewTask({
        title: "",
        description: "",
        priority: "Medium",
        status: "Pending",
        dueDate: ""
      });

      setShowForm(false);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Could not create task."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteTask = async (taskId) => {
    try {
      setError("");
      await deleteTask(taskId);

      setTasks((previousTasks) =>
        previousTasks.filter((task) => task._id !== taskId)
      );
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Could not delete task."
      );
    }
  };

  const handleUpdateTask = (updatedTask) => {
    setTasks((previousTasks) =>
      previousTasks.map((task) =>
        task._id === updatedTask._id
          ? formatTask(updatedTask)
          : task
      )
    );
  };

  const handleProfileSave = async (e) => {
    e.preventDefault();

    setProfileMessage("");
    setProfileError("");

    const trimmedName = profileName.trim();

    if (trimmedName.length < 2 || trimmedName.length > 50) {
      setProfileError("Name must be between 2 and 50 characters.");
      return;
    }

    try {
      setProfileSaving(true);

      const response = await updateProfile({
        name: trimmedName
      });

      const updatedUser = response.data.user;

      setProfileName(updatedUser.name);

      if (onUserUpdate) {
        onUserUpdate(updatedUser);
      }

      setProfileMessage("Profile updated successfully!");
    } catch (err) {
      setProfileError(
        err.response?.data?.message ||
        "Could not update your profile."
      );
    } finally {
      setProfileSaving(false);
    }
  };

  const filteredTasks =
    activeView === "completed"
      ? tasks.filter((task) => task.status === "Completed")
      : activeView === "pending"
        ? tasks.filter((task) => task.status === "Pending")
        : tasks;

  const pageTitles = {
    dashboard: "Recent Tasks",
    all: "All Tasks",
    completed: "Completed Tasks",
    pending: "Pending Tasks",
    settings: "Settings"
  };

  return (
    <div className="flex min-h-screen bg-slate-50">

      <Sidebar
        onLogout={onLogout}
        activeView={activeView}
        onNavigate={setActiveView}
      />

      <main className="flex-1 min-w-0 p-4 sm:p-8">

        <Header user={user} />

        {activeView === "settings" ? (
          <div className="mt-8 max-w-2xl bg-white rounded-xl p-6 sm:p-8 shadow-sm border">

            <div className="flex items-center gap-3 mb-6">
              <div className="bg-blue-100 text-blue-600 p-3 rounded-xl">
                <User size={24} />
              </div>

              <div>
                <h2 className="text-xl font-bold text-slate-800">
                  Profile Settings
                </h2>
                <p className="text-sm text-slate-500">
                  Manage your personal information.
                </p>
              </div>
            </div>

            <form onSubmit={handleProfileSave} className="space-y-5">

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Full Name
                </label>

                <input
                  type="text"
                  value={profileName}
                  onChange={(e) => setProfileName(e.target.value)}
                  minLength={2}
                  maxLength={50}
                  required
                  placeholder="Enter your full name"
                  className="w-full border border-slate-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Email Address
                </label>

                <input
                  type="email"
                  value={user?.email || ""}
                  disabled
                  className="w-full border border-slate-200 bg-slate-100 text-slate-500 rounded-lg p-3 cursor-not-allowed"
                />

                <p className="text-xs text-slate-400 mt-1">
                  Email address cannot be changed here.
                </p>
              </div>

              {profileMessage && (
                <p className="text-green-700 bg-green-50 p-3 rounded-lg text-sm">
                  {profileMessage}
                </p>
              )}

              {profileError && (
                <p className="text-red-600 bg-red-50 p-3 rounded-lg text-sm">
                  {profileError}
                </p>
              )}

              <button
                type="submit"
                disabled={profileSaving}
                className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg disabled:opacity-50"
              >
                <Save size={18} />
                {profileSaving ? "Saving..." : "Save Changes"}
              </button>

            </form>
          </div>
        ) : (
          <>

            {activeView === "dashboard" && (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">

                <StatCard
                  title="Total Tasks"
                  count={tasks.length.toString()}
                  icon={<ListTodo />}
                  color="bg-blue-100 text-blue-600"
                />

                <StatCard
                  title="Pending Tasks"
                  count={tasks.filter(
                    (task) => task.status === "Pending"
                  ).length.toString()}
                  icon={<Clock />}
                  color="bg-yellow-100 text-yellow-600"
                />

                <StatCard
                  title="Completed Tasks"
                  count={tasks.filter(
                    (task) => task.status === "Completed"
                  ).length.toString()}
                  icon={<CheckCircle />}
                  color="bg-green-100 text-green-600"
                />

                <StatCard
                  title="In Progress"
                  count={tasks.filter(
                    (task) => task.status === "In Progress"
                  ).length.toString()}
                  icon={<Activity />}
                  color="bg-purple-100 text-purple-600"
                />

              </div>
            )}

            <div className="flex flex-wrap justify-between items-center gap-3 mt-10 mb-5">

              <h2 className="text-xl font-bold text-slate-800">
                {pageTitles[activeView]}
              </h2>

              <div className="flex gap-2">

                <button
                  type="button"
                  onClick={fetchTasks}
                  disabled={loading}
                  title="Refresh tasks"
                  className="flex items-center gap-2 bg-white border text-slate-700 px-3 py-2 rounded-lg hover:bg-slate-100 disabled:opacity-50"
                >
                  <RefreshCw size={18} />
                  Refresh
                </button>

                <button
                  type="button"
                  onClick={() => setShowForm(!showForm)}
                  className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
                >
                  <Plus size={18} />
                  Add Task
                </button>

              </div>
            </div>

            {showForm && (
              <form
                onSubmit={handleAddTask}
                className="bg-white p-6 rounded-xl shadow-sm border mb-6 space-y-4"
              >
                <h2 className="text-xl font-bold">
                  Create New Task
                </h2>

                <input
                  type="text"
                  placeholder="Task title"
                  required
                  maxLength={100}
                  value={newTask.title}
                  onChange={(e) =>
                    setNewTask({
                      ...newTask,
                      title: e.target.value
                    })
                  }
                  className="w-full border rounded-lg p-3"
                />

                <textarea
                  placeholder="Task description"
                  maxLength={1000}
                  value={newTask.description}
                  onChange={(e) =>
                    setNewTask({
                      ...newTask,
                      description: e.target.value
                    })
                  }
                  className="w-full border rounded-lg p-3"
                  rows="3"
                />

                <select
                  value={newTask.priority}
                  onChange={(e) =>
                    setNewTask({
                      ...newTask,
                      priority: e.target.value
                    })
                  }
                  className="w-full border rounded-lg p-3"
                >
                  <option value="Low">Low Priority</option>
                  <option value="Medium">Medium Priority</option>
                  <option value="High">High Priority</option>
                </select>

                <select
                  value={newTask.status}
                  onChange={(e) =>
                    setNewTask({
                      ...newTask,
                      status: e.target.value
                    })
                  }
                  className="w-full border rounded-lg p-3"
                >
                  <option value="Pending">Pending</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Completed">Completed</option>
                </select>

                <input
                  type="date"
                  value={newTask.dueDate}
                  onChange={(e) =>
                    setNewTask({
                      ...newTask,
                      dueDate: e.target.value
                    })
                  }
                  className="w-full border rounded-lg p-3"
                />

                <div className="flex gap-3">

                  <button
                    type="submit"
                    disabled={saving}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg disabled:opacity-50"
                  >
                    {saving ? "Saving..." : "Save Task"}
                  </button>

                  <button
                    type="button"
                    onClick={() => setShowForm(false)}
                    className="bg-slate-200 hover:bg-slate-300 px-5 py-2 rounded-lg"
                  >
                    Cancel
                  </button>

                </div>
              </form>
            )}

            {error && (
              <p className="text-red-600 bg-red-50 p-3 rounded-lg mb-4">
                {error}
              </p>
            )}

            {loading && (
              <p className="text-slate-500">
                Loading tasks...
              </p>
            )}

            {!loading && !error && filteredTasks.length === 0 && (
              <div className="text-center bg-white p-10 rounded-xl border">
                <ListTodo
                  size={40}
                  className="mx-auto text-slate-400 mb-3"
                />

                <h3 className="text-lg font-semibold text-slate-700">
                  No tasks found
                </h3>

                <p className="text-slate-500 mt-2">
                  Start organizing your work by creating a task.
                </p>

                <button
                  type="button"
                  onClick={() => setShowForm(true)}
                  className="mt-4 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg"
                >
                  Create Your First Task
                </button>
              </div>
            )}

            {!loading && filteredTasks.length > 0 && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                {filteredTasks.map((task) => (
                  <TaskCard
                    key={task._id}
                    task={task}
                    onDelete={handleDeleteTask}
                    onUpdate={handleUpdateTask}
                  />
                ))}
              </div>
            )}

          </>
        )}

      </main>
    </div>
  );
}
