import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import RegisterPage from './pages/RegisterPage';
import LoginPage from './pages/LoginPage';
import ProtectedRoute from './routes/ProtectedRoute';

/**
 * Example protected page (to be replaced with real protected content)
 */
const Dashboard = () => (
  <div className="flex flex-col min-h-screen bg-white text-gray-900">
    <main className="flex-1 flex flex-col items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl w-full text-center">
        <h1 className="text-3xl font-bold mb-4">Dashboard</h1>
        <p className="text-lg text-gray-700">
          Welcome to your dashboard! This is a protected route.
        </p>
      </div>
    </main>
  </div>
);

/**
 * App
 * Main app component with routing setup.
 * Handles public and protected routes.
 */
const App = () => (
  <Router>
    <Routes>
      {/* Public routes */}
      <Route path="/" element={<LandingPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/login" element={<LoginPage />} />

      {/* Example protected route */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />

      {/* Catch-all: redirect to landing page */}
      <Route path="*" element={<LandingPage />} />
    </Routes>
  </Router>
);

export default App;