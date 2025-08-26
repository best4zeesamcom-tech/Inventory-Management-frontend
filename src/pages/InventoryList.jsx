import React, { useState, useEffect } from "react";
import { Search, Edit, Trash2, Plus, Boxes } from "lucide-react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const InventoryList = () => {
  const [items, setItems] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredItems, setFilteredItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  // Fetch items
  useEffect(() => {
    const fetchItems = async () => {
      try {
        const response = await axios.get("http://localhost:5000/api/items");
        setItems(response.data.data || response.data);
        setLoading(false);
      } catch (err) {
        setError(
          err.response?.data?.message || err.message || "Failed to fetch items"
        );
        setLoading(false);
      }
    };
    fetchItems();
  }, []);

  // Filter items
  // Filter items
// Filter items (by name, category, id, date, showroom quantities)
useEffect(() => {
  const filtered = items.filter((item) => {
    const term = searchTerm.toLowerCase();

    const matchesName = item.itemName?.toLowerCase().includes(term);
    const matchesCategory = item.category?.toLowerCase().includes(term);
    const matchesId = item.itemId?.toString().toLowerCase().includes(term);

    // Convert date to readable format
    const formattedDate = new Date(item.lastUpdated)
      .toLocaleDateString()
      .toLowerCase();
    const matchesDate = formattedDate.includes(term);

    // Check showroom quantities
    const matchesShowroomA = item.quantity?.showroomA
      ?.toString()
      .toLowerCase()
      .includes(term);
    const matchesShowroomB = item.quantity?.showroomB
      ?.toString()
      .toLowerCase()
      .includes(term);

    return (
      matchesName ||
      matchesCategory ||
      matchesId ||
      matchesDate ||
      matchesShowroomA ||
      matchesShowroomB
    );
  });

  setFilteredItems(filtered);
}, [items, searchTerm]);



  // Handle delete
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this item?")) {
      try {
        await axios.delete(`http://localhost:5000/api/items/${id}`);
        setItems(items.filter((item) => item._id !== id));
      } catch (err) {
        setError(
          err.response?.data?.message || err.message || "Failed to delete item"
        );
      }
    }
  };

  const handleAddItem = () => navigate("/add-item");
  const handleEditItem = (id) => navigate(`/edit-item/${id}`);

  if (loading) return <div className="ml-64 p-8">Loading items...</div>;
  if (error)
    return <div className="ml-64 p-8 text-red-500 font-semibold">Error: {error}</div>;

  return (
    <div className="ml-64 p-8 bg-gradient-to-br from-gray-50 to-gray-100 min-h-screen">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-2">
          <Boxes className="text-blue-600" /> Inventory Management
        </h1>
        <button
          onClick={handleAddItem}
          className="flex items-center px-5 py-2.5 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl shadow hover:bg-blue-700 transition-all"
        >
          <Plus size={18} className="mr-2" />
          Add New Item
        </button>
      </div>

      {/* Search */}
      <div className="mb-8">
        <div className="relative max-w-lg">
          <Search
            className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
            size={20}
          />
          <input
            type="text"
            placeholder="🔍 Search items by name or category..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Grid Cards */}
<div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
  {filteredItems.map((item) => (
    <div
      key={item._id}
      className="relative bg-white p-6 rounded-xl shadow hover:shadow-lg transition-all border border-gray-100"
    >
      {/* Item ID Badge */}
      <span className="absolute  right-4 px-3 py-1 text-xs font-bold rounded-lg bg-gradient-to-r from-red-500 to-pink-500 text-white shadow">
        #{item.itemId}
      </span>

      {/* Header */}
      <div className="flex justify-between items-start">
        <h2 className="text-xl font-semibold text-gray-800">
          {item.itemName}
        </h2>
      
      </div>

      {/* Details */}
      <div className="mt-5 space-y-3">
        <p className="text-sm flex items-center gap-2">
          <span className="font-medium text-gray-600">Showroom A:</span>
          <span className="px-2 py-1 bg-green-100 text-green-700 rounded-lg text-xs font-semibold">
            {item.quantity?.showroomA || 0}
          </span>
        </p>
        <p className="text-sm flex items-center gap-2">
          <span className="font-medium text-gray-600">Showroom B:</span>
          <span className="px-2 py-1 bg-purple-100 text-purple-700 rounded-lg text-xs font-semibold">
            {item.quantity?.showroomB || 0}
          </span>
        </p>
        
        <p className="text-xs text-gray-500">
          Last Updated:{" "}
          {new Date(item.lastUpdated).toLocaleDateString()}
        </p>
          <span className="absolute top-20 right-4 px-3 py-1 text-xs font-medium rounded-full bg-blue-100 text-blue-700 capitalize shadow">
  {item.category}
</span>

      </div>

      {/* Actions */}
      <div className="flex justify-end mt-5 gap-2">
        <button
          onClick={() => handleEditItem(item._id)}
          className="flex items-center px-3 py-1.5 text-sm text-blue-600 hover:bg-blue-50 rounded-lg transition"
        >
          <Edit size={16} className="mr-1" /> Edit
        </button>
        <button
          onClick={() => handleDelete(item._id)}
          className="flex items-center px-3 py-1.5 text-sm text-red-600 hover:bg-red-50 rounded-lg transition"
        >
          <Trash2 size={16} className="mr-1" /> Delete
        </button>
      </div>
    </div>
  ))}

  {filteredItems.length === 0 && (
    <div className="col-span-full text-center py-10 text-gray-500 bg-white shadow rounded-xl">
      {items.length === 0
        ? "No inventory items found. Add your first item!"
        : "No matching items found"}
    </div>
  )}
</div>

    </div>
  );
};

export default InventoryList;
