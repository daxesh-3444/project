import React from "react";

const cards = [
  {
    title: "Page Headers",
    examples: "10 Examples",
    img: "https://i.postimg.cc/2y4dyM00/asset-0.jpg",
    href: "#page-headers",
  },
  {
    title: "Features",
    examples: "14 Examples",
    img: "https://i.postimg.cc/Dw8m7Z7B/asset-1.png",
    href: "#features",
  },
  {
    title: "Pricing",
    examples: "8 Examples",
    img: "https://i.postimg.cc/YCBfcrqT/asset-2.jpg",
    href: "#pricing",
  },
  {
    title: "FAQ",
    examples: "1 Example",
    img: "https://i.postimg.cc/QtrMgJ1y/asset-3.png",
    href: "#faq",
  },
  {
    title: "Blog Posts",
    examples: "11 Examples",
    img: "https://i.postimg.cc/4yWNgCMD/asset-4.jpg",
    href: "#blog-posts",
  },
  {
    title: "Testimonials",
    examples: "11 Examples",
    img: "https://i.postimg.cc/qqfFXpJ0/asset-33.png",
    href: "#testimonials",
  },
  {
    title: "Teams",
    examples: "6 Examples",
    img: "https://i.postimg.cc/x81ngxCt/asset-6.png",
    href: "#teams",
  },
  {
    title: "Stats",
    examples: "3 Examples",
    img: "https://i.postimg.cc/bYZzG57w/asset-7.png",
    href: "#stats",
  },
  {
    title: "Call to Actions",
    examples: "8 Examples",
    img: "https://i.postimg.cc/6pXwmpy8/asset-8.jpg",
    href: "#call-to-actions",
  },
  {
    title: "Applications",
    examples: "6 Examples",
    img: "https://i.postimg.cc/Vk641jSp/asset-9.jpg",
    href: "#applications",
  },
  {
    title: "Content Sections",
    examples: "8 Examples",
    img: "https://i.postimg.cc/2yrFtvRH/asset-13.jpg",
    href: "#content",
  },
  {
    title: "Logo Areas",
    examples: "4 Examples",
    img: "https://i.postimg.cc/MZmYQsVg/asset-10.jpg",
    href: "#logos",
  },
  {
    title: "Footers",
    examples: "10 Examples",
    img: "https://i.postimg.cc/Gh3xJkjt/asset-11.png",
    href: "#footers",
  },
  {
    title: "General Cards",
    examples: "9 Examples",
    img: "https://i.postimg.cc/BvFTQNJY/asset-12.jpg",
    href: "#general-cards",
  },
];

const DesignBlock = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 lg:px-8 grid grid-cols-1 lg:grid-cols-4 gap-12 items-start">
      {/* Left Intro Block */}
      <div className="text-center lg:text-left">
        <h3 className="text-3xl font-bold text-gray-800 mb-2">Design Blocks</h3>
        <p className="text-gray-500 max-w-xs mx-auto lg:mx-0">
          A selection of 45 page sections that fit perfectly in any combination
        </p>
      </div>

      {/* Cards Grid */}
      <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">
        {cards.map((card, index) => (
          <a
            key={index}
            href={card.href}
            className="group bg-white rounded-2xl shadow-md hover:shadow-xl transition overflow-hidden block relative"
          >
            <div className="w-full h-40 bg-gray-200 overflow-hidden relative">
              <img
                src={card.img}
                alt={`${card.title} preview`}
                className="w-full h-full object-cover transform transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition duration-500"></div>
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

export default DesignBlock;
