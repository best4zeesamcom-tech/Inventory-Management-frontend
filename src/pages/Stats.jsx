import React, { useEffect, useState } from "react";
import axios from "axios";

const StatsPage = () => {
  const [stats, setStats] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/items/profit-by-role")
       .then((res) => {
      console.log("API Response:", res.data);  // ✅ Add this line
      setStats(res.data);
    })
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="p-8 ml-64">
      <h2 className="text-2xl font-bold mb-6">Total Sales & Profit by Role</h2>

      <table className="min-w-full bg-white border border-gray-200 shadow-lg rounded-lg overflow-hidden">
        <thead className="bg-gray-100">
          <tr>
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Role</th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Total Items Sold</th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Total Profit</th>
          </tr>
        </thead>
        <tbody>
          {stats.map((s, idx) => (
            <tr key={idx} className="border-t">
              <td className="px-6 py-4">{s.role}</td>
              <td className="px-6 py-4">{s.totalItemsSold}</td>
              <td className="px-6 py-4">${s.totalProfit}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default StatsPage;
