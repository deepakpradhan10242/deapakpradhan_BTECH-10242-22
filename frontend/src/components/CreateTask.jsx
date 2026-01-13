import { useState } from "react";
import api from "../api/axios";

export default function CreateTask({ onCreated }) {
  const [form, setForm] = useState({
    title: "",
    description: "",
    dueDate: ""
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const { title, description, dueDate } = form;

    // Frontend validation
    if (!title || !description || !dueDate) {
      setError("Title, description and due date are required");
      return;
    }

    setLoading(true);

    try {
      await api.post("/tasks", {
        title,
        description,
        dueDate
      });

      setForm({ title: "", description: "", dueDate: "" });
      onCreated();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to create task");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white border rounded-lg p-4 mb-6"
    >
      <h2 className="font-semibold mb-3">Create Task</h2>

      {error && (
        <p className="text-red-500 text-sm mb-3">{error}</p>
      )}

      <input
        name="title"
        placeholder="Title"
        className="w-full border rounded p-2 mb-3"
        value={form.title}
        onChange={handleChange}
      />

      <textarea
        name="description"
        placeholder="Description"
        className="w-full border rounded p-2 mb-3"
        value={form.description}
        onChange={handleChange}
      />

      <input
        type="date"
        name="dueDate"
        className="w-full border rounded p-2 mb-4"
        value={form.dueDate}
        onChange={handleChange}
      />

      <button
        disabled={loading}
        className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded transition disabled:opacity-60"
      >
        {loading ? "Creating..." : "Add Task"}
      </button>
    </form>
  );
}
