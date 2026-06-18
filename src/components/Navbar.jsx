import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

/**
 * Navbar
 * Adaptive navigation bar with links to landing, register, and login pages.
 * Responsive and accessible.
 */
const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  // Navigation links for guest users
  const navLinks = [
    { name: 'Home', to: '/', exact: true },
    { name: 'Register', to: '/register' },
    { name: 'Log In', to: '/login' },
  ];

  // Determine if a link is active
  const isActive = (to, exact = false) => {
    if (exact) {
      return location.pathname === to;
    }
    return location.pathname.startsWith(to);
  };

  // Toggle mobile menu
  const handleMobileToggle = () => {
    setMobileOpen((open) => !open);
  };

  // Close mobile menu on navigation
  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <nav className="bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo/Brand */}
          <div className="flex-shrink-0 flex items-center">
            <Link
              to="/"
              className="flex items-center space-x-2 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded"
              aria-label="WriteSpace Home"
              onClick={handleNavClick}
            >
              <span className="text-xl font-bold text-blue-600">WriteSpace</span>
            </Link>
          </div>
          {/* Desktop Nav */}
          <div className="hidden sm:ml-6 sm:flex sm:space-x-8 items-center">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={handleNavClick}
                className={`inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium transition-colors ${
                  isActive(link.to, link.exact)
                    ? 'border-blue-600 text-blue-700'
                    : 'border-transparent text-gray-700 hover:border-blue-400 hover:text-blue-600'
                } focus:outline-none focus:ring-2 focus:ring-blue-500`}
                aria-current={isActive(link.to, link.exact) ? 'page' : undefined}
              >
                {link.name}
              </Link>
            ))}
          </div>
          {/* Mobile menu button */}
          <div className="flex items-center sm:hidden">
            <button
              type="button"
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-blue-600 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500"
              aria-controls="mobile-menu"
              aria-expanded={mobileOpen}
              aria-label="Open main menu"
              onClick={handleMobileToggle}
            >
              <svg
                className={`${mobileOpen ? 'hidden' : 'block'} h-6 w-6`}
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden={!mobileOpen}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
              <svg
                className={`${mobileOpen ? 'block' : 'hidden'} h-6 w-6`}
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden={mobileOpen}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
      {/* Mobile Nav */}
      <div
        className={`sm:hidden transition-all duration-200 ${
          mobileOpen ? 'block' : 'hidden'
        }`}
        id="mobile-menu"
      >
        <div className="pt-2 pb-3 space-y-1">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={handleNavClick}
              className={`block pl-3 pr-4 py-2 border-l-4 text-base font-medium ${
                isActive(link.to, link.exact)
                  ? 'bg-blue-50 border-blue-600 text-blue-700'
                  : 'border-transparent text-gray-700 hover:bg-blue-50 hover:border-blue-400 hover:text-blue-600'
              } focus:outline-none focus:ring-2 focus:ring-blue-500`}
              aria-current={isActive(link.to, link.exact) ? 'page' : undefined}
            >
              {link.name}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;