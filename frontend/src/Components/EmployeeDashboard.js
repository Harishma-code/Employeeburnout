import { useState } from "react";
import { submitAssessment } from "../api";

function EmployeeDashboard({ onLogout }) {
  const [result, setResult] = useState(null);

  const handleSubmit = async () => {
    try {
      const response = await submitAssessment({
        work_hours: 9,
        stress_level: 8,
        fatigue: 7,
      });

      setResult(response.data);
    } catch (error) {
      alert(error.response?.data?.msg || "Assessment failed");
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center">

      <h1 className="text-3xl font-bold mb-4">
        Employee Dashboard
      </h1>

      <button
        onClick={handleSubmit}
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        Submit Assessment
      </button>

      {result && (
        <div className="mt-4">
          <p>Score: {result.burnout_score}</p>
          <p>Level: {result.burnout_level}</p>
        </div>
      )}

      <button
        onClick={onLogout}
        className="mt-6 bg-red-500 text-white px-4 py-2 rounded"
      >
        Logout
      </button>

    </div>
  );
}

export default EmployeeDashboard;
