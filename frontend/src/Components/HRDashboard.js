import { useEffect, useState } from "react";
import { getStats } from "../api";

function HRDashboard({ onLogout }) {
  const [stats, setStats] = useState([]);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await getStats();
        setStats(response.data);
      } catch (error) {
        alert(error.response?.data?.msg || "Failed to load stats");
      }
    };

    fetchStats();
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center">

      <h1 className="text-3xl font-bold mb-4">
        HR Dashboard
      </h1>

      {stats.map((item, index) => (
        <div key={index}>
          <p>Level: {item._id}</p>
          <p>Total: {item.total}</p>
          <p>Average Score: {item.avg_score?.toFixed(2)}</p>
        </div>
      ))}

      <button
        onClick={onLogout}
        className="mt-6 bg-red-500 text-white px-4 py-2 rounded"
      >
        Logout
      </button>

    </div>
  );
}

export default HRDashboard;
