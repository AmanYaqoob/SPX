import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from './components/ui/sonner';

import Login from './components/Auth/Login';
import Signup from './components/Auth/Signup';
import MobileLayout from './components/Layout/MobileLayout';
import HomePage from './components/Pages/Dashboard/HomePage';
import EarnPage from './components/Pages/Dashboard/EarnPage';
import FriendsPage from './components/Pages/Dashboard/FriendsPage';
import WalletPage from './components/Pages/Dashboard/WalletPage';
import KYCPage from './components/Pages/Dashboard/KYCPage';
import ReelPage from './components/Pages/Dashboard/ReelPage';
import WhitePaperPage from './components/Pages/Dashboard/WhitePaperPage';
import RatingPage from './components/Pages/Dashboard/RatingPage';
import AdminDashboard from './components/Admin/AdminDashboard';

function App() {
  const [isAuthenticated, setIsAuthenticated] = React.useState(() => {
    return localStorage.getItem('isAuthenticated') === 'true';
  });

  const handleLogin = () => {
    localStorage.setItem('isAuthenticated', 'true');
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    localStorage.removeItem('isAuthenticated');
    localStorage.removeItem('userRole');
    setIsAuthenticated(false);
  };

  return (
    <>
      <div className="noise-overlay" />
      <Router>
        <Routes>
          <Route path="/login" element={!isAuthenticated ? <Login onLogin={handleLogin} /> : <Navigate to="/" />} />
          <Route path="/signup" element={!isAuthenticated ? <Signup /> : <Navigate to="/" />} />
          
          <Route path="/" element={isAuthenticated ? <MobileLayout onLogout={handleLogout} /> : <Navigate to="/login" />}>
            <Route index element={<HomePage />} />
            <Route path="earn" element={<EarnPage />} />
            <Route path="friends" element={<FriendsPage />} />
            <Route path="wallet" element={<WalletPage />} />
            <Route path="rating" element={<RatingPage />} />
            <Route path="kyc" element={<KYCPage />} />
            <Route path="reel" element={<ReelPage />} />
            <Route path="whitepaper" element={<WhitePaperPage />} />
            <Route path="admin" element={<AdminDashboard />} />
          </Route>
        </Routes>
      </Router>
      <Toaster position="top-center" richColors />
    </>
  );
}

export default App;