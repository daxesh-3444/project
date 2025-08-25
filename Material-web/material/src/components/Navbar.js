import React, { useState } from "react";

const Navbar = () => {
  const [openMenu, setOpenMenu] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  const toggleMenu = (menu) => {
    setOpenMenu(openMenu === menu ? null : menu);
  };

  return (
    <nav className=" fixed top-0 left-0 w-full z-50">
      <div className="bg-gray-200 shadow-md rounded-lg relative mt-10">
         
      <div className="container mx-auto flex justify-between items-center px-6 py-3">
        {/* Logo */}
        <div className="font-bold text-lg text-gray-800">Material Kit 2</div>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-6 items-center">
          {/* Pages Dropdown */}
          <div className="relative">
            <button
              onClick={() => toggleMenu("pages")}
              className="flex items-center space-x-1 hover:text-blue-600"
            >
              <span>Pages</span>
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M19 9l-7 7-7-7" strokeWidth="2" />
              </svg>
            </button>

            {openMenu === "pages" && (
              <div className="absolute left-0 mt-2 bg-white shadow-lg rounded-lg p-6 grid grid-cols-3 gap-6 w-[600px]">
                {/* Column 1 */}
                <div>
                  <h4 className="font-semibold mb-2">Landing Pages</h4>
                  <ul className="space-y-2 text-gray-600">
                    <li className="hover:text-blue-500 cursor-pointer">
                      Coworking
                    </li>
                    <li className="hover:text-blue-500 cursor-pointer">
                      Rental
                    </li>
                  </ul>
                  <h4 className="font-semibold mt-4 mb-2">Company</h4>
                  <ul className="space-y-2 text-gray-600">
                    <li className="hover:text-blue-500 cursor-pointer">
                      About Us
                    </li>
                    <li className="hover:text-blue-500 cursor-pointer">
                      Pricing
                    </li>
                  </ul>
                </div>
                {/* Column 2 */}
                <div>
                  <h4 className="font-semibold mb-2">Support</h4>
                  <ul className="space-y-2 text-gray-600">
                    <li className="hover:text-blue-500 cursor-pointer">
                      Help Center
                    </li>
                    <li className="hover:text-blue-500 cursor-pointer">
                      Contact Us
                    </li>
                    <li className="hover:text-blue-500 cursor-pointer">FAQ</li>
                    <li className="hover:text-blue-500 cursor-pointer">
                      Privacy
                    </li>
                  </ul>
                  <h4 className="font-semibold mt-4 mb-2">Apps</h4>
                  <ul className="space-y-2 text-gray-600">
                    <li className="hover:text-blue-500 cursor-pointer">
                      Desktop App
                    </li>
                  </ul>
                </div>
                {/* Column 3 */}
                <div>
                  <h4 className="font-semibold mb-2">Blogs</h4>
                  <ul className="space-y-2 text-gray-600">
                    <li className="hover:text-blue-500 cursor-pointer">
                      Single Article
                    </li>
                    <li className="hover:text-blue-500 cursor-pointer">
                      Author
                    </li>
                  </ul>
                  <h4 className="font-semibold mt-4 mb-2">Extra</h4>
                  <ul className="space-y-2 text-gray-600">
                    <li className="hover:text-blue-500 cursor-pointer">
                      Virtual Reality
                    </li>
                  </ul>
                </div>
              </div>
            )}
          </div>

          {/* Account Dropdown */}
          <div className="relative">
            <button
              onClick={() => toggleMenu("account")}
              className="flex items-center space-x-1 hover:text-blue-600"
            >
              <span>Account</span>
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M19 9l-7 7-7-7" strokeWidth="2" />
              </svg>
            </button>
            {openMenu === "account" && (
              <div className="absolute left-0 mt-2 bg-white shadow-lg rounded-lg p-4 w-48">
                <ul className="space-y-3 text-gray-700">
                  <li className="hover:text-blue-500 cursor-pointer">Sign In</li>
                  <li className="hover:text-blue-500 cursor-pointer">Sign Up</li>
                  <li className="hover:text-blue-500 cursor-pointer">
                    Reset Password
                  </li>
                </ul>
              </div>
            )}
          </div>

          {/* Sections Dropdown */}
          <div className="relative">
            <button
              onClick={() => toggleMenu("sections")}
              className="flex items-center space-x-1 hover:text-blue-600"
            >
              <span>Sections</span>
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M19 9l-7 7-7-7" strokeWidth="2" />
              </svg>
            </button>
            {openMenu === "sections" && (
              <div className="absolute left-0 mt-2 bg-white shadow-lg rounded-lg p-4 w-64">
                <ul className="space-y-2 text-gray-700">
                  <li className="hover:text-blue-500">Page Sections</li>
                  <li className="hover:text-blue-500">Navigation</li>
                  <li className="hover:text-blue-500">Input Areas</li>
                  <li className="hover:text-blue-500">Attention Catchers</li>
                  <li className="hover:text-blue-500">Elements</li>
                </ul>
              </div>
            )}
          </div>

          {/* Docs Dropdown */}
          <div className="relative">
            <button
              onClick={() => toggleMenu("docs")}
              className="flex items-center space-x-1 hover:text-blue-600"
            >
              <span>Docs</span>
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M19 9l-7 7-7-7" strokeWidth="2" />
              </svg>
            </button>
            {openMenu === "docs" && (
              <div className="absolute left-0 mt-2 bg-white shadow-lg rounded-lg p-4 w-64">
                <ul className="space-y-3 text-gray-700">
                  <li className="hover:text-blue-500">Getting Started</li>
                  <li className="hover:text-blue-500">Foundation</li>
                  <li className="hover:text-blue-500">Components</li>
                  <li className="hover:text-blue-500">Plugins</li>
                </ul>
              </div>
            )}
          </div>

          {/* Buy Now Button */}
          <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
            BUY NOW
          </button>
        </div>

        {/* Mobile Hamburger */}
        <div className="md:hidden">
          <button onClick={() => setMobileOpen(!mobileOpen)} className="focus:outline-none">
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d={
                  mobileOpen
                    ? "M6 18L18 6M6 6l12 12"
                    : "M4 6h16M4 12h16M4 18h16"
                }
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="relative z-10 md:hidden bg-gray-100 p-4 space-y-4">
          <button className="block w-full text-left">Pages</button>
          <button className="block w-full text-left">Account</button>
          <button className="block w-full text-left">Sections</button>
          <button className="block w-full text-left">Docs</button>
          <button className="block w-full bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
            BUY NOW
          </button>
        </div>
      )}
      </div>
    </nav>
  );
};

export default Navbar;
