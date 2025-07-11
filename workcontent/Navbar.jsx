"use client";
import { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="w-full bg-white shadow-sm sticky top-5 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="bg-blue-500 p-2 rounded-lg text-white font-bold text-xl">⚡</div>
            <span className="font-bold text-xl text-gray-900">Base</span>
          </div>

          {/* Hamburger Button (Mobile) */}
          <div className="md:hidden">
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                {menuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex space-x-8 ml-10 relative">
            <a href="/" className="text-gray-700 hover:text-blue-600 text-sm font-medium">Home</a>
            <a href="/about" className="text-gray-700 hover:text-blue-600 text-sm font-medium">About</a>
            <a href="/features" className="text-gray-700 hover:text-blue-600 text-sm font-medium">Features</a>
            <a href="/pricing" className="text-gray-700 hover:text-blue-600 text-sm font-medium">Pricing</a>

            {/* Dropdown */}
            <div className="relative group">
              <button className="text-gray-700 hover:text-blue-600 text-sm font-medium inline-flex items-center">
                Pages
                <svg className="ml-1 h-4 w-4 fill-current" viewBox="0 0 20 20">
                  <path d="M5.25 7.5L10 12.25L14.75 7.5H5.25Z" />
                </svg>
              </button>
              <div className="absolute left-0 mt-2 w-40 bg-white shadow-lg rounded-md opacity-0 group-hover:opacity-100 invisible group-hover:visible transition-all duration-300 z-40">
                <a href="/blogs" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Blog grids</a>
                <a href="/signup" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Sign Up</a>
                <a href="signin" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Sign In</a>
              </div>
            </div>

            <a href="#" className="text-gray-700 hover:text-blue-600 text-sm font-medium">Support</a>
          </div>

          {/* Action Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <a href="#" className="text-blue-700 font-semibold hover:underline text-sm">Sign In</a>
            <a href="#" className="bg-blue-600 text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-blue-700 transition">
              Sign Up
            </a>
          </div>
        </div>

        {/* Mobile Menu - Animated Slide Down */}
        <div
          className={`md:hidden absolute left-0 top-full w-full bg-white shadow-lg rounded-md overflow-hidden transition-all duration-300 ease-in-out z-40 ${
            menuOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <a href="#" className="block px-4 py-2 text-gray-700 text-sm font-medium hover:text-blue-600">Home</a>
          <a href="#" className="block px-4 py-2 text-gray-700 text-sm font-medium hover:text-blue-600">About</a>
          <a href="#" className="block px-4 py-2 text-gray-700 text-sm font-medium hover:text-blue-600">Features</a>
          <a href="#" className="block px-4 py-2 text-gray-700 text-sm font-medium hover:text-blue-600">Pricing</a>

          {/* Mobile Dropdown Pages */}
          <div className="border-t pt-2 px-4">
            <span className="block text-sm font-semibold text-gray-900 mb-1">Pages</span>
            <a href="#" className="block text-sm text-gray-600 hover:text-blue-600 pl-2">Blog grids</a>
            <a href="#" className="block text-sm text-gray-600 hover:text-blue-600 pl-2">Sign Up</a>
            <a href="#" className="block text-sm text-gray-600 hover:text-blue-600 pl-2">Sign In</a>
          </div>

          <a href="#" className="block px-4 py-2 text-gray-700 text-sm font-medium hover:text-blue-600 mt-2">Support</a>
          <div className="pt-2 px-4 border-t flex gap-4 pb-4">
            <a href="#" className="text-blue-700 font-semibold hover:underline text-sm">Sign In</a>
            <a href="#" className="bg-blue-600 text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-blue-700 transition">
              Sign Up
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
