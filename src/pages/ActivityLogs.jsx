import React, { useState, useEffect } from "react";
import { Clock } from "lucide-react";

const ActivityLogs = () => {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadLogs = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch("http://localhost:5000/api/items");
        if (!response.ok) throw new Error("Failed to fetch logs");

        const items = await response.json();

        // Convert items → activity log format
        const formattedLogs = items.map((item, idx) => ({
          id: idx + 1,
          timestamp: item.lastUpdated || new Date(),
          user: item.performedBy || "N/A",
          role: item.role || "N/A",
          action: item.action || "N/A",
          item: item.itemName || item.name || "Unnamed",
        }));

        // Sort latest first
        const sortedLogs = formattedLogs.sort(
          (a, b) => new Date(b.timestamp) - new Date(a.timestamp)
        );

        setLogs(sortedLogs);
      } catch (err) {
        console.error(err);
        setError("Failed to load activity logs.");
      } finally {
        setLoading(false);
      }
    };

    loadLogs();
  }, []);

  const formatDateTime = (timestamp) => {
    const date = new Date(timestamp);
    return {
      date: date.toLocaleDateString(),
      time: date.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      }),
    };
  };

  const getActionBadge = (action) => {
    const colors = {
      "Add Item": "bg-green-100 text-green-800 border border-green-200",
      Transfer: "bg-blue-100 text-blue-800 border border-blue-200",
      Damage: "bg-red-100 text-red-800 border border-red-200",
      "Update Quality":
        "bg-yellow-100 text-yellow-800 border border-yellow-200",
    };
    return (
      <span
        className={`px-3 py-1 inline-flex text-xs font-semibold rounded-full  ${
          colors[action] || "bg-orange-100 text-gray-800 border"
        }`}
      >
        {action}
      </span>
    );
  };

  return (
    <div className="ml-64 p-8 min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50">
      {/* Header */}
      <div className="flex items-center gap-2 mb-6">
        <Clock className="text-indigo-600" size={28} />
        <h1 className="text-3xl font-extrabold text-indigo-700">
          Activity Logs
        </h1>
      </div>

      {/* Logs Table */}
      <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-indigo-100">
        {loading ? (
          <div className="text-center py-12 text-gray-500">Loading...</div>
        ) : error ? (
          <div className="text-center py-12 text-red-500">{error}</div>
        ) : logs.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gradient-to-r from-blue-500 to-purple-600 text-white">
                <tr>
                  <th className="px-6 py-3 text-left font-semibold uppercase tracking-wider">
                    Date
                  </th>
                  <th className="px-6 py-3 text-left font-semibold uppercase tracking-wider">
                    Time
                  </th>
                  <th className="px-6 py-3 text-left font-semibold uppercase tracking-wider">
                    User
                  </th>
                  <th className="px-6 py-3 text-left font-semibold uppercase tracking-wider">
                    Role
                  </th>
                  <th className="px-6 py-3 text-left font-semibold uppercase tracking-wider">
                    Action
                  </th>
                  <th className="px-6 py-3 text-left font-semibold uppercase tracking-wider">
                    Item
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {logs.map((log) => {
                  const { date, time } = formatDateTime(log.timestamp);
                  return (
                    <tr
                      key={log.id}
                      className="hover:bg-indigo-50 transition-colors"
                    >
                      <td className="px-6 py-4 text-gray-800">{date}</td>
                      <td className="px-6 py-4 text-gray-800">{time}</td>
                      <td className="px-6 py-4 font-medium text-indigo-700">
                        {log.user}
                      </td>
                      <td className="px-6 py-4 text-gray-600">{log.role}</td>
                      <td className="px-6 py-4">{getActionBadge(log.action)}</td>
                      <td className="px-6 py-4 text-gray-800">{log.item}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-500">No activity logs found.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ActivityLogs;
