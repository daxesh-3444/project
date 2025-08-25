import React from 'react'
import { FaCheckCircle, FaPhoneAlt } from 'react-icons/fa';
import Footer from './Footer';

// ✅ FeatureItem को यहाँ डिफाइन किया गया है
function FeatureItem({ text }) {
  return (
    <div className="flex items-center space-x-2">
      <FaCheckCircle className="text-blue-600" />
      <span className="text-gray-700">{text}</span>
    </div>
  );
}

function About() {
  return (
    <section className="bg-[#f4f9ff] py-4" id="about">
      <section className="bg-white py-28">
        <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column */}
          <div  data-aos="fade-up"
            data-aos-delay="200">
            <p className="text-blue-600 font-semibold uppercase mb-2">More About Us</p>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Voluptas enim suscipit temporibus
            </h2>
            <p className="text-gray-600 mb-6">
              Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium
              doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore
              veritatis et quasi architecto beatae vitae dicta sunt explicabo.
            </p>

            {/* Features List */}
            <div className="grid sm:grid-cols-2 gap-4 mb-8">
              <FeatureItem text="Lorem ipsum dolor sit amet" />
              <FeatureItem text="Incididunt ut labore et" />
              <FeatureItem text="Consectetur adipiscing elit" />
              <FeatureItem text="Dolore magna aliqua" />
              <FeatureItem text="Sed do eiusmod tempor" />
              <FeatureItem text="Ut enim ad minim veniam" />
            </div>

            {/* Profile & Call Info */}
            <div className="flex items-center ">
            <div>
                  <img
                src="https://bootstrapmade.com/content/demo/iLanding/assets/img/avatar-1.webp"
                alt="Mario Smith"
                className="w-14 h-14 rounded-full object-cover"
              />
              <div>
                <h4 className="font-semibold text-gray-800">Mario Smith</h4>
                <p className="text-blue-600 text-sm">CEO & Founder</p>
              </div>
            </div>
              <div className="ml-auto bg-white shadow-md px-4 py-2 rounded-xl flex items-center gap-2">
                <FaPhoneAlt className="text-blue-600" />
                <div>
                  <p className="text-sm text-gray-500">Call us anytime</p>
                  <p className="text-gray-900 font-semibold">+123 456-789</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Images and Badge */}
          <div className="relative"  data-aos="fade-up"
            data-aos-delay="300">
            <img
              src="https://bootstrapmade.com/content/demo/iLanding/assets/img/about-5.webp"
              alt="Team Office"
              className="w-full h-[400px] object-cover rounded-xl shadow-xl"
            />
            <img
              src="https://bootstrapmade.com/content/demo/iLanding/assets/img/about-2.webp"
              alt="Woman with laptop"
              className="absolute top-10 left-[-30px] w-60 h-72 object-cover rounded-xl border-4 border-white shadow-lg"
            />

            <div className="absolute bottom-6 right-6 bg-blue-600 animate-bounce text-white px-6 py-4 rounded-xl shadow-lg">
              <h3 className="text-3xl font-bold">15+</h3>
              <p className="text-sm">Years of experience in business service</p>
            </div>
          </div>
        </div>
        
      </section>
      {/* footer */}
      {/* <Footer/> */}
      
    </section>
  );
}

export default About;
