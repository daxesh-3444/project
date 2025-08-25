import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const LogoSlider = () => {
  const settings = {
    infinite: true,
    autoplay: true,
    autoplaySpeed: 2500,
    speed: 800,
    slidesToShow: 5,
    slidesToScroll: 1,
    arrows: false,
    dots: true,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 3 } },
      { breakpoint: 768, settings: { slidesToShow: 2 } },
      { breakpoint: 480, settings: { slidesToShow: 1 } },
    ],
  };

  return (
    <div className="bg-white py-10 md:py-16">
      <div className="max-w-7xl mx-auto px-6 " data-aos="fade-up" data-aos-delay="100">
        <Slider {...settings}>
          {/* Slide 1 */}
          <div className="flex justify-center items-center px-4">
            <img
              src="https://bootstrapmade.com/content/demo/iLanding/assets/img/clients/client-3.png"
              alt="LifeGroups"
              className="max-h-20 opacity-40 hover:opacity-100 transition duration-300 ease-in-out"
            />
          </div>

          {/* Slide 2 */}
          <div className="flex justify-center items-center px-4">
            <img
              src="https://bootstrapmade.com/content/demo/iLanding/assets/img/clients/client-4.png"
              alt="Grabyo"
              className="max-h-20 opacity-40 hover:opacity-100 transition duration-300 ease-in-out"
            />
          </div>

          {/* Slide 3 */}
          <div className="flex justify-center items-center px-4">
            <img
              src="https://bootstrapmade.com/content/demo/iLanding/assets/img/clients/client-5.png"
              alt="Citrus"
              className="max-h-20 opacity-40 hover:opacity-100 transition duration-300 ease-in-out"
            />
          </div>

          {/* Slide 4 */}
          <div className="flex justify-center items-center px-4">
            <img
              src="https://bootstrapmade.com/content/demo/iLanding/assets/img/clients/client-6.png"
              alt="Trustly"
              className="max-h-20 opacity-40 hover:opacity-100 transition duration-300 ease-in-out"
            />
          </div>

          {/* Slide 5 */}
          <div className="flex justify-center items-center px-4">
            <img
              src="https://bootstrapmade.com/content/demo/iLanding/assets/img/clients/client-7.png"
              alt="Oldendorff"
              className="max-h-20 opacity-40 hover:opacity-100 transition duration-300 ease-in-out"
            />
          </div>

          {/* Slide 6 */}
          <div className="flex justify-center items-center px-4">
            <img
              src="https://bootstrapmade.com/content/demo/iLanding/assets/img/clients/client-8.png"
              alt="Lilly"
              className="max-h-20 opacity-40 hover:opacity-100 transition duration-300 ease-in-out"
            />
          </div>

          {/* Slide 7 */}
          <div className="flex justify-center items-center px-4">
            <img
              src="https://bootstrapmade.com/content/demo/iLanding/assets/img/clients/client-2.png"
              alt="belimo"
              className="max-h-20 opacity-40 hover:opacity-100 transition duration-300 ease-in-out"
            />
          </div>
        </Slider>
      </div>
    </div>
  );
};

export default LogoSlider;
