import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Package, 
  Plus, 
  Search, 
  WifiOff, 
  Activity,
  BarChart3,   // ✅ new icon for stats
  LogOut 
} from 'lucide-react';

const Sidebar = ({ isOnline, onLogout }) => {
  const location = useLocation();

  const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
    { icon: Package, label: 'Inventory List', path: '/inventory' },
    { icon: Plus, label: 'Add/Edit Item Form', path: '/add-item' },
    { icon: Search, label: 'Search Availability', path: '/search' },
    { icon: Activity, label: 'Activity Logs', path: '/logs' },
    { icon: BarChart3, label: 'Stats by Role', path: '/stats' }, // ✅ added stats page
  ];

  return (
    <div className="w-64 bg-gray-800 h-screen fixed left-0 top-0 flex flex-col">
      <div className="p-6">
        <h1 className="text-white font-bold text-lg">Inventory Management</h1>
      </div>
      
      <nav className="flex-1">
        <ul className="space-y-2 px-4">
          {menuItems.map((item, index) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            
            return (
              <li key={index}>
                <Link
                  to={item.path}
                  className={`flex items-center space-x-3 px-4 py-3 rounded-lg text-sm transition-colors ${
                    isActive 
                      ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white' 
                      : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                  }`}
                >
                  <Icon size={18} />
                  <span>{item.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
      
      <div className="p-4 border-t border-gray-700">
        <div className={`flex items-center space-x-2 mb-4 px-2 py-1 rounded ${
          isOnline ? 'text-green-400' : 'text-red-400'
        }`}>
          <WifiOff size={16} />
          <span className="text-sm">
            {isOnline ? 'Online' : 'Offline'}
          </span>
        </div>
        
        <button
          onClick={onLogout}
          className="w-full flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 hover:bg-blue-700 text-white rounded-lg text-sm transition-colors"
        >
          <LogOut size={16} />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
