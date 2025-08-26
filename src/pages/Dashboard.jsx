import React, { useState, useEffect } from 'react';
import { FaBox, FaExclamationTriangle, FaExchangeAlt } from 'react-icons/fa';

const Dashboard = () => {
  const [metrics, setMetrics] = useState({ totalItems: 0, damaged: 0, transfer: 0 });
  const [activityLogs, setActivityLogs] = useState([]);
  const [filteredLogs, setFilteredLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const storedUser = JSON.parse(localStorage.getItem('user')) || {};
  const { name: loggedUserName, role: loggedUserRole } = storedUser;

  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        setError('');

        const response = await fetch('http://localhost:5000/api/items');
        if (!response.ok) throw new Error('API request failed');

        const items = await response.json();

        setMetrics({
          totalItems: items.length,
          damaged: items.filter(item => item.action?.toLowerCase() === 'damage').length,
          transfer: items.filter(item => item.action?.toLowerCase().includes('transfer')).length
        });

        // ✅ Add quantity, totalSale & profit into logs
        const logs = items.map(item => {
          const quantity =
            (item.quantity?.showroomA || 0) +
            (item.quantity?.showroomB || 0);

          const totalSale = (item.soldPrice || 0) * quantity;
          const profit = ((item.soldPrice || 0) - (item.initialPrice || 0)) * quantity;

          return {
            id: item.itemId || 'N/A',
            timestamp: item.lastUpdated || new Date(),
            user: item.performedBy || 'N/A',
            role: item.role || 'N/A',
            action: item.action || 'N/A',
            item: item.itemName || item.name,
            initialPrice: item.initialPrice || 0,
            soldPrice: item.soldPrice || 0,
            quantity,
            totalSale,
            profit,
          };
        });

        const sortedLogs = logs.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
        setActivityLogs(sortedLogs);
        setFilteredLogs(sortedLogs);

      } catch (err) {
        console.error('Failed to load data:', err);
        setError('Failed to load data. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  // ✅ Include quantity, totalSale & profit in global search
  useEffect(() => {
    const term = searchTerm.toLowerCase();

    const filtered = activityLogs.filter((log) => {
      const timeStr = new Date(log.timestamp).toLocaleString().toLowerCase();

      return (
        log.id.toString().toLowerCase().includes(term) ||
        timeStr.includes(term) ||
        log.user.toLowerCase().includes(term) ||
        log.role.toLowerCase().includes(term) ||
        log.action.toLowerCase().includes(term) ||
        log.item.toLowerCase().includes(term) ||
        log.initialPrice.toString().includes(term) ||
        log.soldPrice.toString().includes(term) ||
        log.quantity.toString().includes(term) ||
        log.totalSale.toString().includes(term) ||
        log.profit.toString().includes(term)
      );
    });

    setFilteredLogs(filtered);
  }, [searchTerm, activityLogs]);

  const formatTime = (timestamp) =>
    new Date(timestamp).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });

  return (
    <div className="ml-64 p-8 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="flex justify-between items-center mb-10">
        <h1 className="text-3xl font-extrabold text-gray-800">📊 Inventory Dashboard</h1>
        <div className="text-sm text-gray-700 bg-white px-4 py-2 rounded-lg shadow">
          Logged in as: <span className="font-medium text-indigo-600">{loggedUserName}</span> ({loggedUserRole})
        </div>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-3 gap-6 mb-10">
        <div className="bg-white rounded-xl shadow-md border border-gray-100 p-6 flex items-center gap-4">
          <div className="p-3 bg-orange-100 rounded-full text-orange-600">
            <FaBox size={22} />
          </div>
          <div>
            <h3 className="text-sm text-gray-500 font-medium">Total Items</h3>
            <p className="text-xl font-bold text-gray-800">{metrics.totalItems}</p>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-md border border-gray-100 p-6 flex items-center gap-4">
          <div className="p-3 bg-red-100 rounded-full text-red-600">
            <FaExclamationTriangle size={22} />
          </div>
          <div>
            <h3 className="text-sm text-gray-500 font-medium">Damaged</h3>
            <p className="text-xl font-bold text-gray-800">{metrics.damaged}</p>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-md border border-gray-100 p-6 flex items-center gap-4">
          <div className="p-3 bg-green-100 rounded-full text-green-600">
            <FaExchangeAlt size={22} />
          </div>
          <div>
            <h3 className="text-sm text-gray-500 font-medium">Transfer</h3>
            <p className="text-xl font-bold text-gray-800">{metrics.transfer}</p>
          </div>
        </div>
      </div>

      {/* Activity Log */}
      <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
        <div className="px-6 py-4 bg-indigo-600 text-white">
          <h2 className="text-lg font-semibold">Activity Log</h2>
        </div>

        {/* Global Search */}
        <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
          <input
            type="text"
            placeholder="🔍 Search logs by ID, user, role, action, item, price, qty, sale or profit..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full border border-gray-300 rounded-full px-4 py-2 text-sm shadow-sm focus:ring-2 focus:ring-indigo-400 outline-none"
          />
        </div>

        {/* Logs */}
        {loading ? (
          <div className="text-center py-8 text-gray-500">Loading...</div>
        ) : error ? (
          <div className="text-center py-8 text-red-500">{error}</div>
        ) : (
          <div className="overflow-x-auto max-h-[350px]">
            <table className="w-full">
              <thead className="bg-gray-100 sticky top-0 z-10">
                <tr>
                  {['ID', 'Time', 'User', 'Role', 'Action', 'Item', 'Qty', 'Initial Price', 'Sold Price', 'Total Sale', 'Profit'].map((col) => (
                    <th key={col} className="px-6 py-3 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredLogs.length > 0 ? (
                  filteredLogs.map((log, index) => (
                    <tr key={index} className="hover:bg-gray-50 transition">
                      <td className="px-6 py-3 text-sm text-gray-900">{log.id}</td>
                      <td className="px-6 py-3 text-sm text-gray-900">{formatTime(log.timestamp)}</td>
                      <td className="px-6 py-3 text-sm text-gray-900">{log.user}</td>
                      <td className="px-6 py-3 text-sm text-gray-900">{log.role}</td>
                      <td className="px-6 py-3 text-sm">
                        <span
                          className={`px-2 py-1 rounded text-xs font-semibold text-white ${
                            log.action.toLowerCase() === 'damage'
                              ? 'bg-red-500'
                              : log.action.toLowerCase() === 'transfer'
                              ? 'bg-green-500'
                              : 'bg-orange-400'
                          }`}
                        >
                          {log.action}
                        </span>
                      </td>
                      <td className="px-6 py-3 text-sm text-gray-900">{log.item}</td>
                      <td className="px-6 py-3 text-sm text-gray-900">{log.quantity}</td>
                      <td className="px-6 py-3 text-sm text-gray-900">Rs{log.initialPrice}</td>
                      <td className="px-6 py-3 text-sm text-gray-900">Rs{log.soldPrice}</td>
                      <td className="px-6 py-3 text-sm text-gray-900">Rs{log.totalSale}</td>
                      <td className={`px-6 py-3 text-sm font-semibold ${log.profit >= 0 ? "text-green-600" : "text-red-600"}`}>
                        Rs{log.profit}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="11" className="text-center py-6 text-gray-500">No activity found</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
