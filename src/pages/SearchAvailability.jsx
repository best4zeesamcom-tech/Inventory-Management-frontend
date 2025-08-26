import React, { useState, useEffect } from 'react';
import { Search } from 'lucide-react';
import axios from 'axios';

const SearchAvailability = () => {
  const [items, setItems] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredItems, setFilteredItems] = useState([]);
  const [selectedShowroom, setSelectedShowroom] = useState('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchItems = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/items');
        console.log("API response:", response.data);
        setItems(response.data.data || response.data);
        setLoading(false);
      } catch (err) {
        setError(err.response?.data?.message || err.message || 'Failed to fetch items');
        setLoading(false);
      }
    };
    fetchItems();
  }, []);


useEffect(() => {
  const term = searchTerm.toLowerCase();

  let filtered = items.filter(item => {
    const totalQuantity = (item.quantity?.showroomA || 0) + (item.quantity?.showroomB || 0);
    const isAvailable = totalQuantity > 0 ? "available" : "out of stock";

    return (
      item.itemName?.toLowerCase().includes(term) ||
      item.category?.toLowerCase().includes(term) ||
      item.itemId?.toLowerCase().includes(term) ||
      isAvailable.toLowerCase().includes(term)
    );
  });

  if (selectedShowroom !== 'all') {
    filtered = filtered.filter(item => 
      (selectedShowroom === 'A' && item.quantity?.showroomA > 0) ||
      (selectedShowroom === 'B' && item.quantity?.showroomB > 0)
    );
  }

  setFilteredItems(filtered);
}, [items, searchTerm, selectedShowroom]);


  if (loading) return <div className="ml-64 p-8">Loading inventory items...</div>;
  if (error) return <div className="ml-64 p-8 text-red-500">Error: {error}</div>;

  const showrooms = ['all', ...new Set(
    items.flatMap(item => [
      item.quantity?.showroomA > 0 ? 'A' : null,
      item.quantity?.showroomB > 0 ? 'B' : null
    ].filter(Boolean))
  )];

  return (
    <div className="ml-64 p-8 min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50">
      <h1 className="text-3xl font-extrabold text-indigo-700 mb-6">🔍 Search Availability</h1>

      {/* Search + Filter */}
      <div className="bg-white rounded-2xl shadow-lg p-6 mb-6 border border-indigo-100">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-indigo-400" size={20} />
            <input
              type="text"
              placeholder="Search by item name or category..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-indigo-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
            />
          </div>
          
          <select
            value={selectedShowroom}
            onChange={(e) => setSelectedShowroom(e.target.value)}
            className="px-4 py-2 border border-indigo-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
          >
            {showrooms.map(showroom => (
              <option key={showroom} value={showroom}>
                {showroom === 'all' ? 'All Showrooms' : `Showroom ${showroom}`}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-indigo-100">
        <table className="w-full">
          <thead className="bg-gradient-to-r from-blue-500 to-purple-600 text-white">
  <tr>
    <th className="px-6 py-3 text-left text-sm font-semibold">Item ID</th>
    <th className="px-6 py-3 text-left text-sm font-semibold">Item Name</th>
    <th className="px-6 py-3 text-left text-sm font-semibold">Category</th>
    <th className="px-6 py-3 text-left text-sm font-semibold">Showroom A</th>
    <th className="px-6 py-3 text-left text-sm font-semibold">Showroom B</th>
    <th className="px-6 py-3 text-left text-sm font-semibold">Total</th>
    <th className="px-6 py-3 text-left text-sm font-semibold">Last Updated</th>
    <th className="px-6 py-3 text-left text-sm font-semibold">Status</th>
  </tr>
</thead>

       <tbody>
  {filteredItems.map((item, index) => {
    const totalQuantity = (item.quantity?.showroomA || 0) + (item.quantity?.showroomB || 0);
    const isAvailable = totalQuantity > 0;

    return (
      <tr 
        key={item.itemId}
        className={index % 2 === 0 ? "bg-white" : "bg-indigo-50"}
      >
        <td className="px-6 py-4 text-sm text-gray-700">{item.itemId}</td>
        <td className="px-6 py-4 text-sm font-medium text-gray-800">{item.itemName}</td>
        <td className="px-6 py-4 text-sm text-gray-700">{item.category}</td>
        <td className="px-6 py-4 text-sm text-gray-700">{item.quantity?.showroomA || 0}</td>
        <td className="px-6 py-4 text-sm text-gray-700">{item.quantity?.showroomB || 0}</td>
        <td className="px-6 py-4 text-sm font-bold text-indigo-700">{totalQuantity}</td>
        <td className="px-6 py-4 text-sm text-gray-600">{new Date(item.lastUpdated).toLocaleDateString()}</td>
        <td className="px-6 py-4">
          <span className={`inline-flex px-3 py-1 rounded-full text-xs font-bold shadow-sm ${
            isAvailable 
              ? 'bg-green-100 text-green-700 border border-green-200' 
              : 'bg-red-100 text-red-700 border border-red-200'
          }`}>
            {isAvailable ? '✅ Available' : '❌ Out of Stock'}
          </span>
        </td>
      </tr>
    );
  })}
</tbody>

        </table>
      </div>

      {filteredItems.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500">No items found matching your search criteria.</p>
        </div>
      )}
    </div>
  );
};

export default SearchAvailability;
