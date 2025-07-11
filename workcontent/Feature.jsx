// components/Features.jsx

import { FaUserAlt, FaGlobe, FaUsers } from "react-icons/fa";

export default function Feature() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-center md:text-left">
          
          {/* Feature 1 */}
          <div className="flex flex-col md:flex-row items-center space-x-0 md:space-x-4 space-y-4 md:space-y-0">
            <div className="bg-pink-500 text-white rounded-full p-4 text-2xl">
              <FaUserAlt />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Cutting-edge Features</h3>
              <p className="text-gray-500 text-sm">Lorem ipsum dolor sit amet conse adipiscing elit.</p>
            </div>
          </div>

          {/* Feature 2 */}
          <div className="flex flex-col md:flex-row items-center space-x-0 md:space-x-4 space-y-4 md:space-y-0">
            <div className="bg-green-500 text-white rounded-full p-4 text-2xl">
              <FaGlobe />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">10+ Useful Integrations</h3>
              <p className="text-gray-500 text-sm">Lorem ipsum dolor sit amet conse adipiscing elit.</p>
            </div>
          </div>

          {/* Feature 3 */}
          <div className="flex flex-col md:flex-row items-center space-x-0 md:space-x-4 space-y-4 md:space-y-0">
            <div className="bg-orange-400 text-white rounded-full p-4 text-2xl">
              <FaUsers />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">High-quality Modern Design</h3>
              <p className="text-gray-500 text-sm">Lorem ipsum dolor sit amet conse adipiscing elit.</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
