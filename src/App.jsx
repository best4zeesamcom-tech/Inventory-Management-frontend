import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import SignUp from './pages/Signup';
import Dashboard from './pages/Dashboard';
import InventoryList from './pages/InventoryList';
import AddEditItem from './pages/AddEditItem';
import SearchAvailability from './pages/SearchAvailability';
import ActivityLogs from './pages/ActivityLogs';
import Sidebar from './components/Sidebar';
import { useIndexedDB } from './hooks/useIndexedDB';
import Stats from "./pages/Stats";
function App() {
  const [user, setUser] = useState(null);
  const { isOnline } = useIndexedDB();

  useEffect(() => {
    // Register service worker for PWA
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js')
        .then((registration) => {
          console.log('SW registered: ', registration);
        })
        .catch((registrationError) => {
          console.log('SW registration failed: ', registrationError);
        });
    }

    // Check if user is already logged in
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const handleLogin = (userData) => {
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
  };

  const handleSignUp = (userData) => {
    // You can add specific signup logic here if needed
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  return (
    <Router>
      {!user ? (
        <Routes>
          <Route path="/login" element={<Login onLogin={handleLogin} />} />
          <Route path="/signup" element={<SignUp onSignUp={handleSignUp} />} />
          <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
      ) : (
        <div className="flex">
          <Sidebar isOnline={isOnline} onLogout={handleLogout} />
          <div className="flex-1">
            <Routes>
              <Route path="/" element={<Navigate to="/dashboard" />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/inventory" element={<InventoryList />} />
              <Route path="/add-item" element={<AddEditItem />} />
              <Route path="/search" element={<SearchAvailability />} />
              <Route path="/logs" element={<ActivityLogs />} />
              <Route path="/stats" element={<Stats />} />
            </Routes>
          </div>
        </div>
      )}
    </Router>
  );
}

export default App;