import React from "react";
import '@fortawesome/fontawesome-free/css/all.min.css';
import Footer from "./Footer";

export default function Services() {
  return (
    <section className="bg-blue-50 py-12" id="services">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-10" data-aos="fade-up" data-aos-delay="100">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
            Services
          </h2>
          <div className="w-16 h-1 bg-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600 text-sm md:text-base">
            Necessitatibus eius consequatur ex aliquid fuga eum quidem sint
            consectetur velit
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Service 1 */}
          <div className="bg-white shadow-md rounded-lg p-6 flex items-start hover:shadow-xl transition" data-aos="fade-up" data-aos-delay="100">
            <div className="flex-shrink-0 w-14 h-14 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 text-2xl mr-4">
              <i className="fas fa-wave-square"></i>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                Nesciunt Mete
              </h3>
              <p className="text-gray-600 mb-3">
                Provident nihil minus qui consequatur non omnis maiores. Eos
                accusantium minus dolores iure perferendis tempore et
                consequatur.
              </p>
              <a
                href="#"
                className="text-blue-600 font-semibold hover:underline flex items-center"
              >
                Read More <span className="ml-1">→</span>
              </a>
            </div>
          </div>

          {/* Service 2 */}
          <div className="bg-white shadow-md rounded-lg p-6 flex items-start hover:shadow-xl transition"  data-aos="fade-up" data-aos-delay="200">
            <div className="flex-shrink-0 w-14 h-14 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 text-2xl mr-4">
              <i className="fas fa-sitemap"></i>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                Eosle Commodi
              </h3>
              <p className="text-gray-600 mb-3">
                Ut autem aut autem non a. Sint sit facilis nam iusto sint.
                Libero corrupti neque eum hic non ut nesciunt dolorem.
              </p>
              <a
                href="#"
                className="text-blue-600 font-semibold hover:underline flex items-center"
              >
                Read More <span className="ml-1">→</span>
              </a>
            </div>
          </div>

          {/* Service 3 */}
          <div className="bg-white shadow-md rounded-lg p-6 flex items-start hover:shadow-xl transition" data-aos="fade-up" data-aos-delay="300">
            <div className="flex-shrink-0 w-14 h-14 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 text-2xl mr-4">
              <i className="fas fa-tv"></i>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                Ledo Markt
              </h3>
              <p className="text-gray-600 mb-3">
                Ut excepturi voluptatem nisi sed. Quidem fuga consequatur. Minus
                ea aut. Vel qui id voluptas adipisci eos earum corrupti.
              </p>
              <a
                href="#"
                className="text-blue-600 font-semibold hover:underline flex items-center"
              >
                Read More <span className="ml-1">→</span>
              </a>
            </div>
          </div>

          {/* Service 4 */}
          <div className="bg-white shadow-md rounded-lg p-6 flex items-start hover:shadow-xl transition" data-aos="fade-up" data-aos-delay="400">
            <div className="flex-shrink-0 w-14 h-14 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 text-2xl mr-4">
              <i className="fas fa-chart-bar"></i>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                Asperiores Commodit
              </h3>
              <p className="text-gray-600 mb-3">
                Non et temporibus minus omnis sed dolor esse consequatur.
                Cupiditate sed error ea fuga sit provident adipisci neque.
              </p>
              <a
                href="#"
                className="text-blue-600 font-semibold hover:underline flex items-center"
              >
                Read More <span className="ml-1">→</span>
              </a>
            </div>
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
