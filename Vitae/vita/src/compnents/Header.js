import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCirclePlay } from "@fortawesome/free-regular-svg-icons";
import { StatsSection } from "./StatsSection";
import { faGear } from "@fortawesome/free-solid-svg-icons";
import 'aos/dist/aos.css';



function Header() {
  return (
    <>
      <section className="bg-[#f4f9ff] py-16">
        <div className="max-w-7xl mx-auto px-6 flex flex-col-reverse lg:flex-row items-center justify-between">
          <div
            className="text-center lg:text-left space-y-6 lg:max-w-xl"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            <div className="inline-flex items-center bg-white px-4 py-2 rounded-full shadow-sm text-blue-600 font-medium">
              <FontAwesomeIcon icon={faGear} size="2x" className="mr-2" />
              Working for your success
            </div>

            <h1 className="text-4xl sm:text-5xl font-bold text-gray-800 leading-tight">
              Maecenas Vitae <br />
              Consectetur Led <br />
              <span className="text-blue-600">Vestibulum Ante</span>
            </h1>

            <p className="text-gray-600 text-base">
              Nullam quis ante. Etiam sit amet orci eget eros faucibus
              tincidunt. Duis leo. Sed fringilla mauris sit amet nibh. Donec
              sodales sagittis magna.
            </p>

            <div className="flex items-center justify-center lg:justify-start gap-4">
              <button className="bg-blue-600 text-white px-6 py-3 rounded-full font-semibold hover:bg-blue-700 transition">
                Get Started
              </button>
              <button className="flex items-center text-gray-600 font-medium hover:text-blue-600 transition">
                <FontAwesomeIcon
                  icon={faCirclePlay}
                  size="2x"
                  className="mr-2"
                />
                Play Video
              </button>
            </div>
          </div>

          <div
            className="mb-12 lg:mb-0  relative w-full lg:w-1/2"
            data-aos="zoom-out"
            data-aos-delay="300"
          >
            <img
              src="https://bootstrapmade.com/content/demo/iLanding/assets/img/illustration-1.webp"
              alt="Team illustration"
              className="w-full max-w-xl mx-auto "
            />
            <div className="absolute bottom-[-30px] bg-white shadow-lg rounded-xl px-6 py-4 flex items-center gap-[50px] w-[90%] max-w-md animate-bounce m-0.5">
              <div className="flex -space-x-2 overflow-hidden">
                <img
                  className="w-8 h-8 rounded-full border-2 border-white"
                  src="https://bootstrapmade.com/content/demo/iLanding/assets/img/avatar-1.webp"
                  alt=""
                />
                <img
                  className="w-8 h-8 rounded-full border-2 border-white"
                  src="https://bootstrapmade.com/content/demo/iLanding/assets/img/avatar-2.webp"
                  alt=""
                />
                <img
                  className="w-8 h-8 rounded-full border-2 border-white"
                  src="https://bootstrapmade.com/content/demo/iLanding/assets/img/avatar-3.webp"
                  alt=""
                />
                <img
                  className="w-8 h-8 rounded-full border-2 border-white"
                  src="https://bootstrapmade.com/content/demo/iLanding/assets/img/avatar-4.webp"
                  alt=""
                />
                <img
                  className="w-8 h-8 rounded-full border-2 border-white"
                  src="https://bootstrapmade.com/content/demo/iLanding/assets/img/avatar-5.webp"
                  alt=""
                />
                <span className="w-8 h-8 flex items-center justify-center bg-blue-600 text-white text-sm font-semibold rounded-full border-2 border-white">
                  12+
                </span>
              </div>
              <p className="text-sm text-gray-600 font-medium">
                12,000+ lorem ipsum dolor sit amet consectetur adipiscing elit
              </p>
            </div>
          </div>
        </div>
        <div>
          <StatsSection />
        </div>
      </section>
    </>
  );
}

export default Header;
