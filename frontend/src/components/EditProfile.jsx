import { useEffect, useState } from "react";
import api from "../api/axios";

export default function EditProfile() {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ name: "", mobile: "" });
  const [loading, setLoading] = useState(false);
  const [alert, setAlert] = useState(null);

  useEffect(() => {
    if (open) fetchProfile();
  }, [open]);

  const fetchProfile = async () => {
    try {
      const res = await api.get("/user/me");
      setForm({
        name: res.data.name || "",
        mobile: res.data.mobile || ""
      });
    } catch {
      showAlert("error", "Failed to load profile");
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const showAlert = (type, message) => {
    setAlert({ type, message });
    setTimeout(() => setAlert(null), 2000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await api.put("/user/me", form);
      showAlert("success", "Profile updated successfully");
    } catch (err) {
      showAlert(
        "error",
        err.response?.data?.message || "Update failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white border rounded-lg p-4 mb-6 relative">
      {/* Alert */}
      {alert && (
        <div
          className={`absolute top-2 right-2 px-4 py-2 rounded text-sm text-white ${
            alert.type === "success" ? "bg-green-500" : "bg-red-500"
          }`}
        >
          {alert.message}
        </div>
      )}

      <button
        onClick={() => setOpen(!open)}
        className="font-medium text-blue-600 hover:underline"
      >
        {open ? "Close Profile" : "Edit Profile"}
      </button>

      {open && (
        <form onSubmit={handleSubmit} className="mt-4 space-y-3">
          <input
            name="name"
            placeholder="Name"
            className="w-full border rounded p-2"
            value={form.name}
            onChange={handleChange}
            required
          />

          <input
            name="mobile"
            placeholder="Mobile"
            className="w-full border rounded p-2"
            value={form.mobile}
            onChange={handleChange}
            required
          />

          <button
            disabled={loading}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded transition disabled:opacity-60"
          >
            {loading ? "Saving..." : "Save Changes"}
          </button>
        </form>
      )}
    </div>
  );
}
