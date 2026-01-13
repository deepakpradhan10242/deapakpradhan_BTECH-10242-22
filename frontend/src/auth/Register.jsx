import { useState } from "react";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    mobile: "",
    password: ""
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Register user
      await api.post("/auth/register", form);

      // Auto-login
      const res = await api.post("/auth/login", {
        email: form.email,
        password: form.password
      });

      // Save token + redirect
      login(res.data.token);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      {error && (
        <p className="text-red-500 text-sm mb-2">{error}</p>
      )}

      <input
        name="name"
        placeholder="Name"
        className="w-full border rounded p-2 mb-3"
        value={form.name}
        onChange={handleChange}
        required
      />

      <input
        name="email"
        type="email"
        placeholder="Email"
        className="w-full border rounded p-2 mb-3"
        value={form.email}
        onChange={handleChange}
        required
      />

      <input
        name="mobile"
        placeholder="Mobile"
        className="w-full border rounded p-2 mb-3"
        value={form.mobile}
        onChange={handleChange}
        required
      />

      <input
        name="password"
        type="password"
        placeholder="Password"
        className="w-full border rounded p-2 mb-4"
        value={form.password}
        onChange={handleChange}
        required
      />

      <button
        disabled={loading}
        className="w-full bg-green-600 hover:bg-green-700 text-white py-2 rounded transition disabled:opacity-60"
      >
        {loading ? "Creating account..." : "Register"}
      </button>
    </form>
  );
}
