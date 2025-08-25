import React from "react";

const elementsData = [
  {
    id: 1,
    href: "#page-headers",
    image: "https://i.postimg.cc/FHX6JrPx/asset-25.png",
    title: "Buttons",
    examples: 6,
  },
  {
    id: 2,
    href: "#features",
    image: "https://i.postimg.cc/Jh1dPTCD/asset-26.png",
    title: "Avatars",
    examples: 6,
  },
  {
    id: 3,
    href: "#pricing",
    image: "https://i.postimg.cc/hjvZqfjK/asset-27.png",
    title: "Dropdowns",
    examples: 2,
  },
  {
    id: 4,
    href: "#faq",
    image: "https://i.postimg.cc/SsPTQk2C/asset-28.png",
    title: "Toggles",
    examples: 2,
  },
  {
    id: 5,
    href: "#blog-posts",
    image: "https://i.postimg.cc/HjD65ztL/asset-29.png",
    title: "Social Buttons",
    examples: 11,
  },
  {
    id: 6,
    href: "#testimonials",
    image: "https://i.postimg.cc/hPLksQQY/asset-30.png",
    title: "Breadcrumbs",
    examples: 11,
  },
  {
    id: 7,
    href: "#testimonials",
    image: "https://i.postimg.cc/RZvjDCcZ/asset-31.png",
    title: "Badges",
    examples: 6,
  },
  {
    id: 8,
    href: "#testimonials",
    image: "https://i.postimg.cc/Gp26bMg0/asset-32.png",
    title: "Progress Bars",
    examples: 10,
  },
  {
    id: 9,
    href: "#testimonials",
    image: "https://i.postimg.cc/qqfFXpJ0/asset-33.png",
    title: "Tables",
    examples: 6,
  },
  {
    id: 10,
    href: "#testimonials",
    image: "https://i.postimg.cc/Kv2V1cpD/asset-34.png",
    title: "Typography",
    examples: 8,
  },
];

const ElementsGrid = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 lg:px-8 grid grid-cols-1 lg:grid-cols-4 gap-12 items-start mt-28">
      {/* Left Intro Block */}
      <div className="text-center lg:text-left">
        <h3 className="text-3xl font-bold text-gray-800 mb-2">Elements</h3>
        <p className="text-gray-500 max-w-xs mx-auto lg:mx-0">
          80+ carefully crafted small elements that come with multiple colors
          and shapes
        </p>
      </div>

      {/* Cards Grid */}
      <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">
        {elementsData.map((item, index) => (
          <a
            key={item.id}
            href={item.href}
            className={`group bg-white rounded-2xl shadow-md hover:shadow-xl transition overflow-hidden block relative`}
          >
            {/* Image Section */}
            <div className="w-full h-40 bg-gray-200 overflow-hidden relative">
              <img
                src={item.image}
                alt={`${item.title} preview`}
                className={`w-full h-full object-cover  transform transition-transform duration-500 group-hover:scale-110  ${
                  index === 0
                    ? "transform transition-transform duration-500 group-hover:scale-110"
                    : ""
                }`}
              />
              {/* Optional Hover Overlay for first card */}
              {index === 0 && (
                <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition duration-500"></div>
              )}
            </div>

            {/* Content Section */}
            <div className="p-6 text-center transform transition-transform duration-500 group-hover:-translate-y-1">
              <h4 className="font-semibold text-lg text-gray-800 group-hover:text-blue-600">
                {item.title}
              </h4>
              <p className="text-gray-500 text-sm mt-1">
                {item.examples} Example{item.examples > 1 ? "s" : ""}
              </p>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
};

export default ElementsGrid;
