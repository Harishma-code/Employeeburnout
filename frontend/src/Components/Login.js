import { useState } from "react";
import { loginUser } from "../api";

function Login({ onLogin, onRegister }) {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await loginUser(formData);
      onLogin(response.data.role);
    } catch (error) {
      alert(error.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 space-y-6">

        <div className="text-center">
          <h2 className="text-3xl font-bold">🔥 Burnout Predictor</h2>
          <p className="text-sm text-gray-600">Employee Wellness System</p>
        </div>

        <form className="space-y-4" onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Enter Email"
            className="w-full px-4 py-3 border rounded-xl"
            value={formData.email}
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
          />

          <input
            type="password"
            placeholder="Enter Password"
            className="w-full px-4 py-3 border rounded-xl"
            value={formData.password}
            onChange={(e) =>
              setFormData({ ...formData, password: e.target.value })
            }
          />

          <button
            type="submit"
            className="w-full py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700"
          >
            🚀 Sign In
          </button>
        </form>

        <div className="text-center text-sm">
          Don't have account?{" "}
          <span
            className="text-blue-600 cursor-pointer hover:underline"
            onClick={onRegister}
          >
            Register
          </span>
        </div>
      </div>
    </div>
  );
}

export default Login;
