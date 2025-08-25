import React from "react";
import Footer from "./Footer";
export default function Pricing() {
  return (
    <section className="bg-blue-50 py-12" id="pricing">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Heading */}
        <div className="text-center mb-10" data-aos="fade-up">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
            Pricing
          </h2>
          <div className="w-16 h-1 bg-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600 text-sm md:text-base">
            Necessitatibus eius consequatur ex aliquid fuga eum quidem sint
            consectetur velit
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8" >
          {/* Basic Plan */}
          <div className="bg-white rounded-xl shadow-lg p-8 flex flex-col justify-between hover:shadow-2xl transition" data-aos="fade-up" data-aos-delay="100">
            <h3 className="text-2xl font-semibold mb-4">Basic Plan</h3>
            <p className="text-gray-600 mb-6">
              Sed ut perspiciatis unde omnis iste natus error sit voluptatem
              accusantium doloremque laudantium totam.
            </p>
            <div className="text-4xl font-bold text-gray-900 mb-6">
              $9.9
              <span className="text-lg font-normal text-gray-500">/ month</span>
            </div>
            <h4 className="font-semibold mb-3">Featured Included:</h4>
            <ul className="space-y-2 mb-6">
              <li className="flex items-center text-gray-700">
                <span className="text-blue-600 mr-2">✔</span>Duis aute irure
                dolor
              </li>
              <li className="flex items-center text-gray-700">
                <span className="text-blue-600 mr-2">✔</span>Excepteur sint
                occaecat
              </li>
              <li className="flex items-center text-gray-700">
                <span className="text-blue-600 mr-2">✔</span>Nemo enim ipsam
                voluptatem
              </li>
            </ul>
            <button className="bg-blue-600 text-white font-semibold py-3 rounded-full hover:bg-blue-700 transition">
              Buy Now →
            </button>
          </div>

          {/* Standard Plan */}
          <div className="bg-blue-600 text-white rounded-xl shadow-lg p-8 relative flex flex-col justify-between hover:shadow-xl transition" data-aos="fade-up" data-aos-delay="200">
            <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white text-blue-600 text-sm font-bold px-4 py-1 rounded-full shadow">
              Most Popular
            </div>
            <h3 className="text-2xl font-semibold mb-4">Standard Plan</h3>
            <p className="mb-6">
              At vero eos et accusamus et iusto odio dignissimos ducimus qui
              blanditiis praesentium voluptatum.
            </p>
            <div className="text-4xl font-bold mb-6">
              $19.9<span className="text-lg font-normal">/ month</span>
            </div>
            <h4 className="font-semibold mb-3">Featured Included:</h4>
            <ul className="space-y-2 mb-6">
              <li className="flex items-center">
                <span className="mr-2">✔</span>Lorem ipsum dolor sit amet
              </li>
              <li className="flex items-center">
                <span className="mr-2">✔</span>Consectetur adipiscing elit
              </li>
              <li className="flex items-center">
                <span className="mr-2">✔</span>Sed do eiusmod tempor
              </li>
              <li className="flex items-center">
                <span className="mr-2">✔</span>Ut labore et dolore magna
              </li>
            </ul>
            <button className="bg-white text-blue-600 font-semibold py-3 rounded-full hover:bg-gray-100 transition">
              Buy Now →
            </button>
          </div>

          {/* Premium Plan */}
          <div className="bg-white rounded-xl shadow-lg p-8 flex flex-col justify-between hover:shadow-2xl transition" data-aos="fade-up" data-aos-delay="300">
            <h3 className="text-2xl font-semibold mb-4">Premium Plan</h3>
            <p className="text-gray-600 mb-6">
              Quis autem vel eum iure reprehenderit qui in ea voluptate velit
              esse quam nihil molestiae.
            </p>
            <div className="text-4xl font-bold text-gray-900 mb-6">
              $39.9
              <span className="text-lg font-normal text-gray-500">/ month</span>
            </div>
            <h4 className="font-semibold mb-3">Featured Included:</h4>
            <ul className="space-y-2 mb-6">
              <li className="flex items-center text-gray-700">
                <span className="text-blue-600 mr-2">✔</span>Temporibus autem
                quibusdam
              </li>
              <li className="flex items-center text-gray-700">
                <span className="text-blue-600 mr-2">✔</span>Saepe eveniet ut et
                voluptates
              </li>
              <li className="flex items-center text-gray-700">
                <span className="text-blue-600 mr-2">✔</span>Nam libero tempore
                soluta
              </li>
              <li className="flex items-center text-gray-700">
                <span className="text-blue-600 mr-2">✔</span>Cumque nihil
                impedit quo
              </li>
              <li className="flex items-center text-gray-700">
                <span className="text-blue-600 mr-2">✔</span>Maxime placeat
                facere possimus
              </li>
            </ul>
            <button className="bg-blue-600 text-white font-semibold py-3 rounded-full hover:bg-blue-700 transition">
              Buy Now →
            </button>
          </div>
        </div>
      </div>


         <section className=" py-8">
         {/* footer */}
      {/* <Footer/> */}
      </section>
    </section>
  );
}
