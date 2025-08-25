function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid grid-cols-1 md:grid-cols-4 gap-8">
        
        {/* Column 1 */}
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-4">iLanding</h2>
          <p className="text-gray-600">A108 Adam Street<br />New York, NY 535022</p>
          <p className="mt-2 text-gray-600">
            <span className="font-semibold">Phone:</span> +1 5589 55488 55
          </p>
          <p className="text-gray-600">
            <span className="font-semibold">Email:</span> info@example.com
          </p>
          {/* Social Icons */}
          <div className="flex gap-3 mt-4">
            <a href="#" className="w-10 h-10 border border-gray-300 rounded-full flex items-center justify-center text-gray-500 hover:text-white hover:bg-blue-600">
              <i className="fa-brands fa-x-twitter"></i>
            </a>
            <a href="#" className="w-10 h-10 border border-gray-300 rounded-full flex items-center justify-center text-gray-500 hover:text-white hover:bg-blue-600">
              <i className="fa-brands fa-facebook-f"></i>
            </a>
            <a href="#" className="w-10 h-10 border border-gray-300 rounded-full flex items-center justify-center text-gray-500 hover:text-white hover:bg-pink-600">
              <i className="fa-brands fa-instagram"></i>
            </a>
            <a href="#" className="w-10 h-10 border border-gray-300 rounded-full flex items-center justify-center text-gray-500 hover:text-white hover:bg-blue-700">
              <i className="fa-brands fa-linkedin-in"></i>
            </a>
          </div>
        </div>

        {/* Column 2 */}
        <div>
          <h3 className="font-bold text-gray-800 mb-4">Useful Links</h3>
          <ul className="space-y-2 text-gray-600">
            <li><a href="#" className="hover:text-blue-600">Home</a></li>
            <li><a href="#" className="hover:text-blue-600">About us</a></li>
            <li><a href="#" className="hover:text-blue-600">Services</a></li>
            <li><a href="#" className="hover:text-blue-600">Terms of service</a></li>
            <li><a href="#" className="hover:text-blue-600">Privacy policy</a></li>x
          </ul>
        </div>

        {/* Column 3 */}
        <div>
          <h3 className="font-bold text-gray-800 mb-4">Our Services</h3>
          <ul className="space-y-2 text-gray-600">
            <li><a href="#" className="hover:text-blue-600">Web Design</a></li>
            <li><a href="#" className="hover:text-blue-600">Web Development</a></li>
            <li><a href="#" className="hover:text-blue-600">Product Management</a></li>
            <li><a href="#" className="hover:text-blue-600">Marketing</a></li>
            <li><a href="#" className="hover:text-blue-600">Graphic Design</a></li>
          </ul>
        </div>

        {/* Column 4 */}
        <div>
          <h3 className="font-bold text-gray-800 mb-4">Hic solutasetp</h3>
          <ul className="space-y-2 text-gray-600">
            <li><a href="#" className="hover:text-blue-600">Molestiae accusamus iure</a></li>
            <li><a href="#" className="hover:text-blue-600">Excepturi dignissimos</a></li>
            <li><a href="#" className="hover:text-blue-600">Suscipit distinctio</a></li>
            <li><a href="#" className="hover:text-blue-600">Dilecta</a></li>
            <li><a href="#" className="hover:text-blue-600">Sit quas consectetur</a></li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-200 text-center py-4 text-gray-600 text-sm">
        © Copyright <span className="font-bold text-gray-800">iLanding</span> All Rights Reserved
      </div>
    </footer>
  );
}

export default Footer;

