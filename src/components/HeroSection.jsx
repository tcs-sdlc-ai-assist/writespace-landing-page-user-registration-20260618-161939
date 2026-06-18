import React from 'react';
import { Link } from 'react-router-dom';

/**
 * HeroSection
 * Engaging hero section introducing WriteSpace.
 * Responsive, accessible, and includes calls to action.
 */
const HeroSection = () => (
  <section
    className="bg-gradient-to-br from-blue-50 via-white to-white py-16"
    aria-labelledby="hero-heading"
  >
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center">
      {/* Left: Text content */}
      <div className="w-full md:w-1/2 text-center md:text-left">
        <h1
          id="hero-heading"
          className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-4"
        >
          Welcome to <span className="text-blue-600">WriteSpace</span>
        </h1>
        <p className="mt-4 text-lg text-gray-700 mb-8">
          Discover, share, and grow with the WriteSpace community. Read the latest blog posts, explore powerful features, and join a space where your words matter.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
          <Link
            to="/register"
            className="inline-block px-8 py-3 rounded-md bg-blue-600 text-white font-semibold text-lg shadow hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition"
          >
            Get Started
          </Link>
          <Link
            to="/login"
            className="inline-block px-8 py-3 rounded-md bg-white border border-blue-600 text-blue-700 font-semibold text-lg shadow hover:bg-blue-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition"
          >
            Log In
          </Link>
        </div>
      </div>
      {/* Right: Illustration */}
      <div className="w-full md:w-1/2 mt-12 md:mt-0 flex justify-center">
        <img
          src="https://illustrations.popsy.co/gray/write.svg"
          alt="Illustration of writing and creativity"
          className="w-full max-w-md h-auto"
          loading="lazy"
        />
      </div>
    </div>
  </section>
);

export default HeroSection;