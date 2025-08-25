import React from "react";

const cardData = [
  {
    img: "https://i.postimg.cc/WbBT5q8L/asset-39.jpg",
    alt: "Coworking",
    title: "Coworking Page",
  },
  {
    img: "https://i.postimg.cc/jd8Y6z1B/asset-40.jpg",
    alt: "Rental",
    title: "Rental Page",
  },
  {
    img: "https://i.postimg.cc/hvWS3VYr/asset-41.jpg",
    alt: "About Us",
    title: "About Us Page",
  },
  {
    img: "https://i.postimg.cc/HsvNYTYG/asset-42.jpg",
    alt: "Pricing",
    title: "Pricing Page",
  },
  {
    img: "https://i.postimg.cc/D0McTyqB/asset-43.jpg",
    alt: "Help Center",
    title: "Help Center",
  },
  {
    img: "https://i.postimg.cc/T3mJzxhJ/asset-44.jpg",
    alt: "Contact",
    title: "Contact Us Page",
  },
  {
    img: "https://i.postimg.cc/2yV42RPv/asset-45.jpg",
    alt: "FAQ",
    title: "FAQ Page",
  },
  {
    img: "https://i.postimg.cc/hPQLmn8R/asset-46.jpg",
    alt: "Privacy",
    title: "Privacy Page",
  },
  {
    img: "https://i.postimg.cc/D0JX1QXP/asset-47.jpg",
    alt: "Desktop App",
    title: "Desktop App Page",
  },
  {
    img: "https://i.postimg.cc/FsHwBcJC/asset-48.jpg",
    alt: "Article",
    title: "Single Article Blog",
  },
  {
    img: "https://i.postimg.cc/1zwdqrLX/asset-49.jpg",
    alt: "Author Blog",
    title: "Author Blog Page",
  },
  {
    img: "https://i.postimg.cc/BQz77z3t/asset-50.jpg",
    alt: "Virtual Reality",
    title: "Virtual Reality",
  },
];

function Boost() {
  return (
    <section>
      {/* Header Section */}
      <div className="text-center mb-16 px-4">
        <span className="inline-block uppercase tracking-wide text-xs font-semibold bg-blue-100 text-blue-600 px-3 py-1 rounded-full mb-4">
          boost creativity
        </span>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-800 mb-4">
          With our coded pages
        </h2>
        <p className="max-w-2xl mx-auto text-gray-500 text-sm sm:text-base">
          The easiest way to get started is to use one of our <br />
          pre-built example pages.
        </p>
      </div>

      {/* Content Section */}
      <section className="bg-white py-16 px-6 md:px-16">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Image Cards */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {cardData.map((card, index) => (
              <div key={index} className="text-center overflow-hidden relative ">
                <img
                  src={card.img}
                  alt={card.alt}
                  className="rounded-lg shadow-lg `w-[100px] h-[150px] object-cover  transform transition-transform duration-500 group-hover:scale-110 "
                />
                <h3 className="mt-2 font-semibold text-lg text-gray-700">
                  {card.title}
                </h3>
              </div>
            ))}
          </div>

          {/* Right Side Text */}
          <div className="lg:col-span-4">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Presentation Pages <br /> for Company, Landing Pages, Blogs and Support
            </h2>
            <p className="text-gray-600">
              These is just a small selection of the multiple possibilities you have.
              Focus on the business, not on the design.
            </p>
          </div>
        </div>
      </section>
    </section>
  );
}

export default Boost;
