import { useState } from "react";
import { registerUser } from "../api";

function Register({ onBack }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "Employee",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await registerUser(formData);

      localStorage.setItem("token", response.data.token);

      alert("Registration successful!");
      onBack();
    } catch (error) {
      alert(error.response?.data?.msg || "Registration failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded shadow-md w-96">

        <h2 className="text-2xl font-bold mb-6 text-center">
          Register
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">

          <input
            type="text"
            placeholder="Full Name"
            className="w-full p-2 border rounded"
            value={formData.name}
            onChange={(e) =>
              setFormData({ ...formData, name: e.target.value })
            }
          />

          <input
            type="email"
            placeholder="Email"
            className="w-full p-2 border rounded"
            value={formData.email}
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full p-2 border rounded"
            value={formData.password}
            onChange={(e) =>
              setFormData({ ...formData, password: e.target.value })
            }
          />

          <select
            className="w-full p-2 border rounded"
            value={formData.role}
            onChange={(e) =>
              setFormData({ ...formData, role: e.target.value })
            }
          >
            <option value="Employee">Employee</option>
            <option value="HR">HR</option>
          </select>

          <button
            type="submit"
            className="w-full bg-green-600 text-white p-2 rounded"
          >
            Register
          </button>

        </form>

        <div className="text-center mt-4">
          <span
            className="text-blue-600 cursor-pointer"
            onClick={onBack}
          >
            Back to Login
          </span>
        </div>

      </div>
    </div>
  );
}

export default Register;
