import React from "react";
import { FaCheckDouble } from "react-icons/fa";
import { FaAward, FaCheckCircle, FaSun, FaShieldAlt } from "react-icons/fa";
import {
  FaDesktop,
  FaFeather,
  FaEye,
  FaCode,
  FaMobileAlt,
  FaChrome,
} from "react-icons/fa";
import LogoSlider from "./LogoSlider";
import Testimonials from "./Testimonials";
import NumberSection from "./NumberSection";
import Footer from "./Footer";

function FeaturesSection() {
  return (
    <section className="bg-white py-16" id="features">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <div data-aos="fade-up" data-aos-delay="200">
          <h2 className="text-3xl font-bold text-gray-800 mb-2">Features</h2>
          <div className="w-16 h-1 bg-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600 mb-8">
            Necessitatibus eius consequatur ex aliquid fuga eum quidem sint
            consectetur velit
          </p>
        </div>

        {/* Toggle Buttons */}
        <div
          className="inline-flex rounded-full bg-gray-100 p-1 mb-12"
          data-aos="fade-up"
        >
          <button className="bg-blue-600 text-white px-6 py-2 rounded-full font-medium shadow">
            Modisit
          </button>
          <button className="px-6 py-2 text-gray-600 font-medium">
            Praesenti
          </button>
          <button className="px-6 py-2 text-gray-600 font-medium">
            Explica
          </button>
        </div>
      </div>

      {/* Main Feature Grid */}
      <div
        className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-10 items-center"
        data-aos="fade-up"
        data-aos-delay="200"
      >
        {/* Left Content */}
        <div>
          <h3 className="text-3xl font-bold text-gray-800 mb-4">
            Voluptatem dignissimos provident
          </h3>
          <div className="w-16 h-1 bg-blue-600 mb-4"></div>
          <p className="italic text-gray-700 mb-6">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>

          {/* Bullet Points */}
          <ul className="space-y-4 text-gray-700">
            <li className="flex items-start gap-2">
              <FaCheckDouble className="text-blue-500 mt-1" />
              Ullamco laboris nisi ut aliquip ex ea commodo consequat.
            </li>
            <li className="flex items-start gap-2">
              <FaCheckDouble className="text-blue-500 mt-1" />
              Duis aute irure dolor in reprehenderit in voluptate velit.
            </li>
            <li className="flex items-start gap-2">
              <FaCheckDouble className="text-blue-500 mt-1" />
              Ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute
              irure dolor in reprehenderit in voluptate trideta storacalaperda
              mastiro dolore eu fugiat nulla pariatur.
            </li>
          </ul>
        </div>

        {/* Right Image */}
        <div className="flex justify-center">
          <img
            src="https://bootstrapmade.com/content/demo/iLanding/assets/img/features-illustration-1.webp"
            alt="Business Chart Illustration"
            className="w-full max-w-md lg:max-w-full"
          />
        </div>
      </div>
      <section className="bg-white mt-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {/* Card 1 */}
          <div
            className="bg-orange-50 rounded-xl p-6 shadow-sm"
            data-aos="zoom-in"
            data-aos-delay="100"
          >
            <div className="text-orange-400 text-3xl mb-4">
              <FaAward />
            </div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              Corporis voluptates
            </h3>
            <p className="text-gray-600 text-sm">
              Consequuntur sunt aut quasi enim aliquam quae harum pariatur
              laboris nisi ut aliquip
            </p>
          </div>

          {/* Card 2 */}
          <div
            className="bg-blue-50 rounded-xl p-6 shadow-sm"
            data-aos="zoom-in"
            data-aos-delay="200"
          >
            <div className="text-blue-500 text-3xl mb-4">
              <FaCheckCircle />
            </div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              Explicabo consectetur
            </h3>
            <p className="text-gray-600 text-sm">
              Est autem dicta beatae suscipit. Sint veritatis et sit quasi ab
              aut inventore
            </p>
          </div>

          {/* Card 3 */}
          <div
            className="bg-green-100 rounded-xl p-6 shadow-sm"
            data-aos="zoom-in"
            data-aos-delay="300"
          >
            <div className="text-green-500 text-3xl mb-4">
              <FaSun />
            </div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              Ullamco laboris
            </h3>
            <p className="text-gray-600 text-sm">
              Excepteur sint occaecat cupidatat non proident, sunt in culpa qui
              officia deserunt
            </p>
          </div>

          {/* Card 4 */}
          <div
            className="bg-red-50 rounded-xl p-6 shadow-sm"
            data-aos="zoom-in"
            data-aos-delay="400"
          >
            <div className="text-red-400 text-3xl mb-4">
              <FaShieldAlt />
            </div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              Labore consequatur
            </h3>
            <p className="text-gray-600 text-sm">
              Aut suscipit aut cum nemo deleniti aut omnis. Doloribus ut maiores
              omnis facere
            </p>
          </div>
        </div>
      </section>
      <section className="bg-[#ffffff] py-16 px-4 sm:px-6 lg:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
          {/* Left Features */}
          <div className="space-y-12">
            {/* Feature 1 */}
            <div
              className="flex flex-row-reverse items-center gap-4"
              data-aos="fade-right"
              data-aos-delay="200"
            >
              <div className="bg-blue-100 text-blue-600 p-4 rounded-full text-xl">
                <FaDesktop />
              </div>
              <div>
                <h3 className="font-semibold text-lg text-gray-800">
                  Use On Any Device
                </h3>
                <p className="text-sm text-gray-600">
                  Vestibulum ante ipsum primis in faucibus orci luctus et
                  ultrices posuere cubilia Curae; In ac dui quis mi consectetuer
                  lacinia.
                </p>
              </div>
            </div>

            {/* Feature 2 */}
            <div
              className="flex flex-row-reverse items-center gap-4"
              data-aos="fade-right"
              data-aos-delay="300"
            >
              {/* Icon Box - now on the right */}
              <div className="bg-blue-100 text-blue-600 p-4 rounded-full text-xl">
                <FaFeather />
              </div>

              {/* Text Content - now on the left */}
              <div>
                <h3 className="font-semibold text-lg text-gray-800">
                  Feather Icons
                </h3>
                <p className="text-sm text-gray-600">
                  Phasellus ullamcorper ipsum rutrum nunc nunc nonummy metus
                  vestibulum volutpat sapien arcu sed augue aliquam erat
                  volutpat.
                </p>
              </div>
            </div>

            {/* Feature 3 */}
            <div
              className="flex flex-row-reverse items-center gap-4"
              data-aos="fade-right"
              data-aos-delay="400"
            >
              <div className="bg-blue-100 text-blue-600 p-4 rounded-full text-xl">
                <FaEye />
              </div>
              <div>
                <h3 className="font-semibold text-lg text-gray-800">
                  Retina Ready
                </h3>
                <p className="text-sm text-gray-600">
                  Aenean tellus metus bibendum sed posuere ac mattis non nunc
                  vestibulum fringilla purus sit amet fermentum aenean commodo.
                </p>
              </div>
            </div>
          </div>

          {/* Center Phone Image (Mocked with a div) */}
          <div
            className="flex justify-center"
            data-aos="zoom-in"
            data-aos-delay="200"
          >
            <img
              src="https://bootstrapmade.com/content/demo/iLanding/assets/img/phone-app-screen.webp"
              alt="Mobile UI"
              className="rounded-2xl shadow-xl max-w-[300px] "
            />
          </div>

          {/* Right Features */}
          <div className="space-y-12">
            {/* Feature 4 */}
            <div
              className="flex items-center gap-4"
              data-aos="fade-left"
              data-aos-delay="200"
            >
              <div className="bg-blue-100 text-blue-600 p-4 rounded-full text-xl">
                <FaCode />
              </div>
              <div>
                <h3 className="font-semibold text-lg text-gray-800">
                  W3C Valid Code
                </h3>
                <p className="text-sm text-gray-600">
                  Donec vitae sapien ut libero venenatis faucibus nullam quis
                  ante etiam sit amet orci eget eros faucibus tincidunt.
                </p>
              </div>
            </div>

            {/* Feature 5 */}
            <div
              className="flex items-center gap-4"
              data-aos="fade-left"
              data-aos-delay="300"
            >
              <div className="bg-blue-100 text-blue-600 p-4 rounded-full text-xl">
                <FaMobileAlt />
              </div>
              <div>
                <h3 className="font-semibold text-lg text-gray-800">
                  Fully Responsive
                </h3>
                <p className="text-sm text-gray-600">
                  Maecenas tempus tellus eget condimentum rhoncus sem quam
                  semper libero sit amet adipiscing sem neque sed ipsum.
                </p>
              </div>
            </div>

            {/* Feature 6 */}
            <div
              className="flex items-center gap-4"
              data-aos="fade-left"
              data-aos-delay="400"
            >
              <div className="bg-blue-100 text-blue-600 p-4 rounded-full text-xl">
                <FaChrome />
              </div>
              <div>
                <h3 className="font-semibold text-lg text-gray-800">
                  Browser Compatibility
                </h3>
                <p className="text-sm text-gray-600">
                  Nullam dictum felis eu pede mollis pretium integer tincidunt
                  cras dapibus vivamus elementum semper nisi aenean vulputate.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="flex justify-center items-center px-4 py-16">
        <div
          className="w-full max-w-7xl bg-blue-500 rounded-xl text-center px-6 lg:px-16 py-16 relative overflow-hidden"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          {/* Background Shapes */}
          <div className="absolute top-10 left-10 w-24 h-24 bg-blue-400 rounded-full opacity-20"></div>
          <div className="absolute top-20 right-20 w-40 h-40 bg-blue-400 rounded-full opacity-20"></div>
          <div className="absolute bottom-16 left-1/3 w-32 h-32 bg-blue-400 rounded-full opacity-10"></div>

          {/* Main Content */}
          <h2 className="text-4xl md:text-5xl font-semibold text-white mb-6">
            Maecenas tempus tellus eget condimentum
          </h2>
          <p className="text-white text-lg max-w-2xl mx-auto mb-8">
            Vestibulum ante ipsum primis in faucibus orci luctus et ultrices
            posuere cubilia Curae; Donec velit neque, auctor sit amet aliquam
            vel
          </p>
          <a
            href="#"
            className="inline-block border-2 border-white text-white rounded-full px-8 py-3 text-lg hover:bg-white hover:text-blue-500 transition"
          >
            Call To Action
          </a>
        </div>
      </section>
      {/* slider */}
      <LogoSlider />

      {/* Testimonial */}
      <Testimonials />

      {/* NumberSection */}
      <NumberSection />

      <section className=" py-8">
        {/* footer */}
        {/* <Footer /> */}
      </section>
    </section>
  );
}

export default FeaturesSection;
