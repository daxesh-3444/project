import React from "react";

const attentionItems = [
  {
    id: 1,
    image: "https://i.postimg.cc/xCBJT40c/asset-21.png",
    title: "Alerts",
    examples: 4,
  },
  {
    id: 2,
    image: "https://i.postimg.cc/Y0g44z98/asset-22.png",
    title: "Notifications",
    examples: 3,
  },
  {
    id: 3,
    image: "https://i.postimg.cc/YqKG5ZnP/asset-23.png",
    title: "Tooltips & Popovers",
    examples: 2,
  },
  {
    id: 4,
    image: "https://i.postimg.cc/W1SdJ3NR/asset-24.png",
    title: "Modals",
    examples: 5,
  },
];

const AttentionGrid = () => {
  return (
    <section>
      <div className="max-w-7xl mx-auto px-4 lg:px-8 grid grid-cols-1 lg:grid-cols-4 gap-12 mt-28 items-start">
        {/* Left Intro Block */}
        <div className="text-center lg:text-left">
          <h3 className="text-3xl font-bold text-gray-800 mb-2">
            Attention Catchers
          </h3>
          <p className="text-gray-500 max-w-xs mx-auto lg:mx-0">
            20+ Fully coded components that popup from different places of the
            screen
          </p>
        </div>

        {/* Right Grid */}
        <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">
          {attentionItems.map((item) => (
            <a
              key={item.id}
              href="#testimonials"
              className="group bg-white rounded-2xl shadow-md hover:shadow-xl transition overflow-hidden block"
            >
              <div className="w-full h-40 bg-gray-200">
                <img
                  src={item.image}
                  alt={`${item.title} preview`}
                  className="w-full h-full object-cover transform transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="p-6 text-center transform transition-transform duration-500 group-hover:-translate-y-1">
                <h4 className="font-semibold text-lg text-gray-800 group-hover:text-blue-600">
                  {item.title}
                </h4>
                <p className="text-gray-500 text-sm mt-1">
                  {item.examples} Examples
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AttentionGrid;
