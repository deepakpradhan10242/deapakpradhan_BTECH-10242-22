import api from "../api/axios";

export default function TaskCard({ task, onDelete }) {
  const handleDelete = async () => {
    const confirm = window.confirm(
      "Are you sure you want to delete this task?"
    );
    if (!confirm) return;

    try {
      await api.delete(`/tasks/${task._id}`);
      onDelete(task._id);
    } catch {
      alert("Failed to delete task");
    }
  };

  return (
    <div className="bg-white border rounded-lg p-3 mb-3 shadow-sm hover:shadow transition">
      <div className="flex justify-between items-start">
        <h3 className="font-medium text-gray-800">{task.title}</h3>
        <button
          onClick={handleDelete}
          className="text-red-500 hover:text-red-600 text-sm"
          title="Delete task"
        >
          ✕
        </button>
      </div>

      <p className="text-sm text-gray-600 mt-1">
        {task.description}
      </p>

      <p className="text-xs text-gray-500 mt-2">
        Due: {new Date(task.dueDate).toLocaleDateString()}
      </p>
    </div>
  );
}
