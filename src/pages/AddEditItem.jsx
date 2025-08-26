import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { FaBox, FaTags, FaWarehouse, FaSortNumericUp, FaExchangeAlt, FaDollarSign } from "react-icons/fa";

const AddEditItem = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    itemName: '',
    category: '',
    quantity: '',
    showroom: '',
    action: 'Add',
    initialPrice: '',
    soldPrice: ''
  });
  const [error, setError] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const storedUser = JSON.parse(localStorage.getItem('user')) || {};
  const { name: loggedUserName, role: loggedUserRole } = storedUser;

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);

    try {
      const token = localStorage.getItem('token');
      if (!token) throw new Error('Authentication required. Please log in.');

      const itemData = {
        ...formData,
        quantity: parseInt(formData.quantity) || 0,
        initialPrice: parseFloat(formData.initialPrice) || 0,
        soldPrice: parseFloat(formData.soldPrice) || 0,
        action: formData.action || "Add",
        performedBy: loggedUserName || "Unknown",
        role: loggedUserRole || "User",
      };

      await axios.post('http://localhost:5000/api/items', itemData, {
        headers: { 'Content-Type': 'application/json' }
      });

      setFormData({ 
        itemName: '', category: '', quantity: '', showroom: '', action: 'Add', 
        initialPrice: '', soldPrice: '' 
      });
      navigate('/inventory', { state: { success: 'Item added successfully!' } });
    } catch (error) {
      setError(error.response?.data?.message || error.message || 'Failed to add item');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCancel = () => navigate('/inventory');

  return (
    <div className="ml-64 p-8 bg-gradient-to-br from-gray-50 to-gray-100 min-h-screen">
      {/* Header */}
      <div className="flex items-center gap-3 mb-10">
        <div className="p-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl shadow-md">
          <FaBox size={22} />
        </div>
        <h1 className="text-3xl font-bold text-gray-800">Add New Item</h1>
      </div>

      {/* Form Card */}
      <div className="bg-white rounded-2xl shadow-lg p-8 max-w-3xl border border-gray-100">
        {error && (
          <div className="mb-6 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Item Name */}
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-2">Item Name *</label>
              <div className="relative">
                <FaBox className="absolute left-3 top-3 text-gray-400" />
                <input
                  type="text"
                  name="itemName"
                  value={formData.itemName}
                  onChange={handleChange}
                  className="w-full pl-10 px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  placeholder="Enter item name"
                  required
                />
              </div>
            </div>

            {/* Category */}
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-2">Category *</label>
              <div className="relative">
                <FaTags className="absolute left-3 top-3 text-gray-400" />
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="w-full pl-10 px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  required
                >
                  <option value="">Select Category</option>
                  <option value="Living Room">Living Room</option>
                  <option value="Bedroom">Bedroom</option>
                  <option value="Dining Room">Dining Room</option>
                  <option value="Office">Office</option>
                  <option value="Outdoor">Outdoor</option>
                  <option value="Kids">Kids</option>
                </select>
              </div>
            </div>

            {/* Quantity */}
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-2">Quantity *</label>
              <div className="relative">
                <FaSortNumericUp className="absolute left-3 top-3 text-gray-400" />
                <input
                  type="number"
                  name="quantity"
                  min="0"
                  value={formData.quantity}
                  onChange={handleChange}
                  className="w-full pl-10 px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  placeholder="Enter quantity"
                  required
                />
              </div>
            </div>

            {/* Showroom */}
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-2">Showroom *</label>
              <div className="relative">
                <FaWarehouse className="absolute left-3 top-3 text-gray-400" />
                <select
                  name="showroom"
                  value={formData.showroom}
                  onChange={handleChange}
                  className="w-full pl-10 px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  required
                >
                  <option value="">Select Showroom</option>
                  <option value="A">Showroom A</option>
                  <option value="B">Showroom B</option>
                </select>
              </div>
            </div>

            {/* Initial Price */}
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-2">Initial Price *</label>
              <div className="relative">
                <FaDollarSign className="absolute left-3 top-3 text-gray-400" />
                <input
                  type="number"
                  name="initialPrice"
                  min="0"
                  step="0.01"
                  value={formData.initialPrice}
                  onChange={handleChange}
                  className="w-full pl-10 px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  placeholder="Enter initial price"
                  required
                />
              </div>
            </div>

            {/* Sold Price */}
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-2">Sold Price</label>
              <div className="relative">
                <FaDollarSign className="absolute left-3 top-3 text-gray-400" />
                <input
                  type="number"
                  name="soldPrice"
                  min="0"
                  step="0.01"
                  value={formData.soldPrice}
                  onChange={handleChange}
                  className="w-full pl-10 px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  placeholder="Enter sold price (if sold)"
                />
              </div>
            </div>

            {/* Action */}
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-2">Action *</label>
              <div className="relative">
                <FaExchangeAlt className="absolute left-3 top-3 text-gray-400" />
                <select
                  name="action"
                  value={formData.action}
                  onChange={handleChange}
                  className="w-full pl-10 px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  required
                >
                  <option value="Add">Add</option>
                  <option value="Transfer">Transfer</option>
                  <option value="Damage">Damage</option>
                </select>
              </div>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex justify-end space-x-4 pt-6 border-t">
            <button
              type="button"
              onClick={handleCancel}
              className="px-6 py-2 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-lg shadow-sm transition-transform transform hover:-translate-y-0.5"
              disabled={isSubmitting}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2 bg-gradient-to-r from-blue-500 to-purple-600 hover:bg-indigo-700 text-white rounded-lg shadow-md transition-transform transform hover:-translate-y-0.5 flex items-center justify-center"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Processing..." : "Add Item"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddEditItem;
