import React, { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import About from "./About";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isDropdownOpen, setDropdownOpen] = useState(false);

  return (
    <section className="postion sticky top-0 z-10">
      <header className="bg-[#f4f9ff] py-4 flex justify-center">
        <div className="bg-white rounded-full shadow-lg px-6 py-3 flex items-center justify-between w-full max-w-[1200px]">
          {/* Logo */}
          <div className="text-2xl font-semibold text-[#1e293b]">iLanding</div>

          {/* Desktop Nav */}
          <nav className="hidden sm:flex space-x-6 text-sm font-medium text-gray-700">
            <a href="/" className="hover:text-blue-600 text-blue-600">
              Home
            </a>
            <a href="#about" className="hover:text-blue-600">
              About
            </a>
            <a href="#features" className="hover:text-blue-600">
              Features
            </a>
            <a href="#services" className="hover:text-blue-600">
              Services
            </a>
            <a href="#pricing" className="hover:text-blue-600">
              Pricing
            </a>

            {/* Dropdown (Desktop) */}
            <div className="relative group">
              <button className="hover:text-blue-600 inline-flex items-center">
                Dropdown <span className="ml-1">▾</span>
              </button>
              <ul className="absolute hidden group-hover:block top-full mt-2 w-48 bg-white border rounded-lg shadow-lg z-50">
                <li>
                  <a href="#" className="block px-4 py-2 hover:bg-gray-100">
                    Dropdown 1
                  </a>
                </li>
                <li>
                  <a href="#" className="block px-4 py-2 hover:bg-gray-100">
                    Dropdown 2
                  </a>
                </li>
              </ul>
            </div>

            <a href="#contact" className="hover:text-blue-600">
              Contact
            </a>
          </nav>

          {/* Get Started Button */}
          <div className="hidden sm:block">
            <a
              href="#about"
              className="bg-blue-500 text-white font-semibold px-5 py-2 rounded-full hover:bg-blue-600 text-sm"
            >
              Get Started
            </a>
          </div>

          {/* Mobile Hamburger */}
          <div className="sm:hidden">
            <button onClick={() => setIsOpen(true)}>
              <FaBars className="text-xl text-gray-800" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div className="fixed inset-0 z-50 bg-white p-6">
          <div className="flex justify-between items-center mb-6">
            <div className="text-2xl font-semibold text-[#1e293b]">
              iLanding
            </div>
            <button onClick={() => setIsOpen(false)}>
              <FaTimes className="text-2xl text-gray-700" />
            </button>
          </div>

          <nav className="flex flex-col space-y-4 text-lg font-medium text-gray-800">
            <a href="#home" className="text-blue-600">
              Home
            </a>
            <a href="#about">About</a>
            <a href="#features">Features</a>
            <a href="#services">Services</a>
            <a href="#pricing">Pricing</a>

            {/* Dropdown Toggle */}
            <div>
              <button
                onClick={() => setDropdownOpen(!isDropdownOpen)}
                className="flex items-center justify-between w-full px-2 py-1 rounded hover:bg-gray-100"
              >
                <span>Dropdown</span>
                <span className="text-lg">{isDropdownOpen ? "▴" : "▾"}</span>
              </button>
              {isDropdownOpen && (
                <ul className="ml-4 mt-2 space-y-2 text-sm text-gray-600">
                  <li>
                    <a href="#" className="block hover:text-blue-600">
                      Dropdown 1
                    </a>
                  </li>
                  <li>
                    <a href="#" className="block hover:text-blue-600">
                      Dropdown 2
                    </a>
                  </li>
                  <li>
                    <a href="#" className="block hover:text-blue-600">
                      Dropdown 3
                    </a>
                  </li>
                </ul>
              )}
            </div>

            <a href="#contact">Contact</a>
          </nav>

          {/* Mobile Button */}
          <div className="mt-6">
            <a
              href="#about"
              className="block w-full bg-blue-500 text-white text-center font-semibold px-5 py-2 rounded-full hover:bg-blue-600"
            >
              Get Started
            </a>
          </div>
        </div>
      )}
    </section>
  );
}

export default Navbar;
