import React from 'react';
import { Link } from 'react-router-dom';

/**
 * Footer
 * Responsive footer for the landing page.
 */
const Footer = () => (
  <footer className="bg-white border-t border-gray-200 mt-8">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col md:flex-row items-center justify-between">
      <div className="flex items-center space-x-2 mb-4 md:mb-0">
        <span className="text-xl font-bold text-blue-600">WriteSpace</span>
        <span className="text-gray-400">|</span>
        <span className="text-sm text-gray-500">&copy; {new Date().getFullYear()} WriteSpace. All rights reserved.</span>
      </div>
      <nav className="flex space-x-6">
        <Link
          to="/"
          className="text-sm text-gray-500 hover:text-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded"
        >
          Home
        </Link>
        <Link
          to="/register"
          className="text-sm text-gray-500 hover:text-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded"
        >
          Register
        </Link>
        <Link
          to="/login"
          className="text-sm text-gray-500 hover:text-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded"
        >
          Log In
        </Link>
      </nav>
    </div>
  </footer>
);

export default Footer;