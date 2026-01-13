import { useState } from "react";
import Login from "./Login";
import Register from "./Register";

export default function AuthCard() {
  const [active, setActive] = useState("login");

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white w-96 rounded shadow">
        <div className="flex border-b">
          <button
            className={`w-1/2 py-2 font-medium ${
              active === "login"
                ? "border-b-2 border-blue-600 text-blue-600"
                : "text-gray-500"
            }`}
            onClick={() => setActive("login")}
          >
            Login
          </button>
          <button
            className={`w-1/2 py-2 font-medium ${
              active === "register"
                ? "border-b-2 border-blue-600 text-blue-600"
                : "text-gray-500"
            }`}
            onClick={() => setActive("register")}
          >
            Register
          </button>
        </div>

        <div className="p-6">
          {active === "login" ? <Login /> : <Register />}
        </div>
      </div>
    </div>
  );
}
