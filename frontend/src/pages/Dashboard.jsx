
import { useEffect, useState } from "react";

import {
  ListTodo,
  Clock,
  CheckCircle,
  Activity,
  Plus
} from "lucide-react";

import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import StatCard from "../components/StatCard";
import TaskCard from "../components/TaskCard";

import {
  getTasks,
  createTask,
  deleteTask
} from "../services/api";

export default function Dashboard({ user, onLogout }) {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [activeView, setActiveView] = useState("dashboard");

  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);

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

  useEffect(() => {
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

    fetchTasks();
  }, []);

  const handleAddTask = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setError("");

      const response = await createTask(newTask);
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

      <main className="flex-1 p-8">

        <Header />

        {activeView === "settings" ? (
          <div className="mt-8 bg-white rounded-xl p-6 shadow-sm border">
            <h2 className="text-xl font-bold text-slate-800">
              Settings
            </h2>
            <p className="text-slate-500 mt-2">
              Settings options will be added soon.
            </p>
          </div>
        ) : (
          <>
            {activeView === "dashboard" && (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">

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

            <div className="flex justify-between items-center mt-10 mb-5">

              <h2 className="text-xl font-bold text-slate-800">
                {pageTitles[activeView]}
              </h2>

              <button
                type="button"
                onClick={() => setShowForm(true)}
                className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
              >
                <Plus size={18} />
                Add Task
              </button>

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
                    className="bg-blue-600 text-white px-5 py-2 rounded-lg disabled:opacity-50"
                  >
                    {saving ? "Saving..." : "Save Task"}
                  </button>

                  <button
                    type="button"
                    onClick={() => setShowForm(false)}
                    className="bg-slate-200 px-5 py-2 rounded-lg"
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
              <p className="text-slate-500 bg-white p-6 rounded-xl">
                No tasks found in this section.
              </p>
            )}

            {!loading && !error && filteredTasks.length > 0 && (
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
