import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import "./FlipCard.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft } from "@fortawesome/free-solid-svg-icons";
import StatsGrid from "./StatsGrid";



const SplitSection = () => {
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  return (
    <header>
      {/* Hero Banner */}
      <div
        className="relative w-full h-[500px] sm:h-[600px] md:h-[700px] lg:h-[800px] bg-cover bg-center flex items-center justify-center text-center"
        style={{
          backgroundImage:
            "url('https://demos.creative-tim.com/material-kit-pro-react/static/media/bg-presentation.88963029.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-transparent" />
        <div className="relative z-10 px-4 sm:px-6 lg:px-8 animate-fadeSlideUp">
          <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-snug">
            Material Kit 2 React
            <span className="bg-white text-black px-2 py-0.5 sm:px-3 sm:py-1 rounded text-xs sm:text-sm ml-1 sm:ml-2">
              PRO
            </span>
          </h1>
          <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-200 mt-3 sm:mt-4 max-w-xl sm:max-w-2xl mx-auto px-2">
            Start the Development with a ReactJS & MUI Design System inspired by
            Material Design.
          </p>
        </div>
      </div>

      {/* Section with Stats and Features */}
      <section className="bg-gradient-to-b from-gray-200 to-white rounded-t-2xl shadow-md">
        {/* ✅ Stats Grid */}
        <StatsGrid />

        {/* Features + Flip Card */}
        <div className="max-w-7xl mx-auto px-4 py-16 grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Flip Card */}
          <div className="perspective w-full max-w-sm h-[400px]">
            <div className="relative w-full h-full transition-transform duration-700 transform-style preserve-3d hover:rotateY-180">
              {/* Front */}
              <div
                className="absolute w-full h-full backface-hidden rounded-lg shadow-lg overflow-hidden text-white flex flex-col justify-center items-center text-center p-8"
                style={{
                  backgroundImage: "url('https://i.postimg.cc/N0YKGZRJ/asset-63.jpg')",
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              >
                <div className="absolute inset-0 bg-blue-500/60"></div>
                <div className="relative z-10">
                  <h3 className="text-3xl font-bold mb-4">Discover More</h3>
                  <p className="mb-6 text-white/90 text-sm md:text-base max-w-xs mx-auto">
                    You will save a lot of time going from prototyping to full-functional
                    code because all elements are implemented.
                  </p>
                  <button className="bg-white text-gray-900 font-semibold px-4 py-2 rounded-md shadow hover:shadow-md transition">
                    START WITH HEADER
                  </button>
                </div>
              </div>

              {/* Back */}
              <div
                className="absolute w-full h-full backface-hidden rotateY-180 bg-white text-gray-800 rounded-xl shadow-lg p-8 flex flex-col items-center justify-center"
                style={{
                  backgroundImage: "url('https://i.postimg.cc/28d7n0WP/asset-62.jpg')",
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              >
                <div className="absolute inset-0 bg-blue-500/60"></div>
                <div className="relative z-10 text-center">
                  <FontAwesomeIcon icon={faArrowLeft} className="text-3xl text-white mb-4" />
                  <h3 className="text-3xl font-bold mb-4 text-white">
                    Feel the <br /> Material Kit
                  </h3>
                  <p className="mb-6 text-white/90 text-sm md:text-base max-w-xs mx-auto">
                    All the MUI components that you need in a development have been
                    re-designed with the new look.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Features */}
          <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-10">
            {[
              {
                icon: "📄",
                title: "Full Documentation",
                desc: "Built by developers for developers. Check the foundation and you will find everything inside our documentation.",
              },
              {
                icon: "🖥️",
                title: "MUI Ready",
                desc: "The world's most popular React components library for building user interfaces.",
              },
              {
                icon: "💰",
                title: "Save Time & Money",
                desc: "Creating your design from scratch with dedicated designers can be very expensive. Start with our Design System.",
              },
              {
                icon: "📱",
                title: "Fully Responsive",
                desc: "Regardless of the screen size, the website content will naturally fit the given resolution.",
              },
            ].map((feature, idx) => (
              <div key={idx} className="flex items-start space-x-4">
                <div className="text-blue-500 text-2xl">{feature.icon}</div>
                <div>
                  <h4 className="text-lg font-semibold">{feature.title}</h4>
                  <p className="text-gray-500 text-sm">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </header>
  );
};

export default SplitSection;
