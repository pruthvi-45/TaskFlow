
import { useState, useEffect } from "react";
import { Trash2, Pencil, Check, X } from "lucide-react";
import { updateTask } from "../services/api";

export default function TaskCard({ task, onDelete, onUpdate }) {
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    title: task.title || "",
    description: task.description || "",
    status: task.status || "Pending",
    priority: task.priority || "Medium",
    dueDate: task.dueDateInput || ""
  });

  // Keep edit form synchronized with the latest task data
  useEffect(() => {
    setFormData({
      title: task.title || "",
      description: task.description || "",
      status: task.status || "Pending",
      priority: task.priority || "Medium",
      dueDate: task.dueDateInput || ""
    });
  }, [
    task.title,
    task.description,
    task.status,
    task.priority,
    task.dueDateInput
  ]);

  const priorityColors = {
    High: "bg-red-100 text-red-600",
    Medium: "bg-yellow-100 text-yellow-700",
    Low: "bg-green-100 text-green-700"
  };

  const handleStatusChange = async (newStatus) => {
    setError("");
    setSaving(true);

    try {
      const response = await updateTask(task._id, {
        status: newStatus
      });

      onUpdate(response.data.task || response.data);
    } catch (err) {
      setError(err.response?.data?.message || "Could not update status.");
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = async (e) => {
    e.preventDefault();
    setError("");
    setSaving(true);

    try {
      const response = await updateTask(task._id, {
        ...formData,
        dueDate: formData.dueDate || null
      });

      onUpdate(response.data.task || response.data);
      setEditing(false);
    } catch (err) {
      setError(err.response?.data?.message || "Could not update task.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm">
      {editing ? (
        <form onSubmit={handleEdit} className="space-y-3">
          <input
            className="w-full border rounded-lg p-2"
            value={formData.title}
            onChange={(e) =>
              setFormData({ ...formData, title: e.target.value })
            }
            placeholder="Task title"
            required
          />

          <textarea
            className="w-full border rounded-lg p-2"
            value={formData.description}
            onChange={(e) =>
              setFormData({ ...formData, description: e.target.value })
            }
            placeholder="Description"
          />

          <select
            className="w-full border rounded-lg p-2"
            value={formData.status}
            onChange={(e) =>
              setFormData({ ...formData, status: e.target.value })
            }
          >
            <option>Pending</option>
            <option>In Progress</option>
            <option>Completed</option>
          </select>

          <select
            className="w-full border rounded-lg p-2"
            value={formData.priority}
            onChange={(e) =>
              setFormData({ ...formData, priority: e.target.value })
            }
          >
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>

          <input
            type="date"
            className="w-full border rounded-lg p-2"
            value={formData.dueDate}
            onChange={(e) =>
              setFormData({ ...formData, dueDate: e.target.value })
            }
          />

          {error && <p className="text-sm text-red-600">{error}</p>}

          <div className="flex gap-2">
            <button
              type="submit"
              disabled={saving}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg"
            >
              <Check size={16} className="inline mr-1" />
              {saving ? "Saving..." : "Save"}
            </button>

            <button
              type="button"
              onClick={() => setEditing(false)}
              className="bg-gray-100 px-4 py-2 rounded-lg"
            >
              <X size={16} className="inline mr-1" />
              Cancel
            </button>
          </div>
        </form>
      ) : (
        <>
          <div className="flex justify-between items-start gap-3">
            <div>
              <h3 className="font-semibold text-lg text-slate-800">
                {task.title}
              </h3>
              <p className="text-sm text-slate-500 mt-1">
                {task.description}
              </p>
            </div>

            <span
              className={`text-xs px-3 py-1 rounded-full ${
                priorityColors[task.priority] || priorityColors.Medium
              }`}
            >
              {task.priority}
            </span>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            <label className="text-sm text-slate-600">
              Status:
              <select
                className="ml-2 border rounded-lg p-2 text-sm"
                value={task.status}
                disabled={saving}
                onChange={(e) => handleStatusChange(e.target.value)}
              >
                <option>Pending</option>
                <option>In Progress</option>
                <option>Completed</option>
              </select>
            </label>

            <span className="text-sm text-slate-500">
              Due: {task.dueDate || "No due date"}
            </span>
          </div>

          {error && <p className="text-sm text-red-600 mt-2">{error}</p>}

          <div className="flex gap-3 mt-4">
            <button
              onClick={() => setEditing(true)}
              className="flex items-center gap-1 text-blue-600 text-sm"
            >
              <Pencil size={16} /> Edit
            </button>

            <button
              onClick={() => {
                if (
                  window.confirm("Are you sure you want to delete this task?")
                ) {
                  onDelete(task._id);
                }
              }}
              className="flex items-center gap-1 text-red-600 text-sm"
            >
              <Trash2 size={16} /> Delete
            </button>
          </div>
        </>
      )}
    </div>
  );
}
