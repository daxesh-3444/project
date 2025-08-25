import React from "react";

const navigationCards = [
  {
    title: "Navbars",
    examples: "4 Examples",
    img: "https://i.postimg.cc/CKmxd64w/asset-14.png",
    href: "#navbars",
  },
  {
    title: "Nav Tabs",
    examples: "2 Examples",
    img: "https://i.postimg.cc/SQwCyJsD/asset-15.png",
    href: "#nav-tabs",
  },
  {
    title: "Pagination",
    examples: "3 Examples",
    img: "https://i.postimg.cc/HsX5jd8H/asset-16.png",
    href: "#pagination",
  },
];

const Navigation = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 lg:px-8 grid grid-cols-1 lg:grid-cols-4 gap-12 mt-28 items-start">
      {/* Left Intro Block */}
      <div className="text-center lg:text-left">
        <h3 className="text-3xl font-bold text-gray-800 mb-2">Navigation</h3>
        <p className="text-gray-500 max-w-xs mx-auto lg:mx-0">
          30+ components that will help go through the pages
        </p>
      </div>

      {/* Right Navigation Block */}
      <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">
        {navigationCards.map((card, index) => (
          <a
            key={index}
            href={card.href}
            className="group bg-white rounded-2xl shadow-md hover:shadow-xl transition overflow-hidden block"
          >
            <div className="w-full h-40 bg-gray-200">
              <img
                src={card.img}
                alt={`${card.title} preview`}
                className="w-full h-full object-cover transform transition-transform duration-500 group-hover:scale-110"
              />
            </div>
            <div className="p-6 text-center transform transition-transform duration-500 group-hover:-translate-y-1">
              <h4 className="font-semibold text-lg text-gray-800 group-hover:text-blue-600">
                {card.title}
              </h4>
              <p className="text-gray-500 text-sm mt-1">{card.examples}</p>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
};

export default Navigation;
