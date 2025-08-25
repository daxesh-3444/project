// src/components/InputSection.js
import React from "react";
import Input from "./Input"; // Only this one is needed

const inputItems = [
  {
    id: 1,
    image: "https://i.postimg.cc/8PNkBSnT/asset-17.png",
    title: "Newsletters",
    examples: 6,
  },
  {
    id: 2,
    image: "https://i.postimg.cc/02nkVBLD/asset-18.png",
    title: "Contact Sections",
    examples: 8,
  },
  {
    id: 3,
    image: "https://i.postimg.cc/fRgwN0Wb/asset-19.png",
    title: "Forms",
    examples: 3,
  },
  {
    id: 4,
    image: "https://i.postimg.cc/JhfMyVkV/asset-20.png",
    title: "Inputs",
    examples: 6,
  },
];

const InputSection = () => {
  return (
    <section>
      <div className="max-w-7xl mx-auto px-4 lg:px-8 grid grid-cols-1 lg:grid-cols-4 gap-12 mt-28 items-start">
        {/* Left Intro Block */}
        <div className="text-center lg:text-left">
          <h3 className="text-3xl font-bold text-gray-800 mb-2">
            Input Areas
          </h3>
          <p className="text-gray-500 max-w-xs mx-auto lg:mx-0">
            50+ elements that you need for text manipulation and insertion
          </p>
        </div>

        {/* Right Navigation Block */}
        <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">
          {inputItems.map((item) => (
            <Input
              key={item.id}
              image={item.image}
              title={item.title}
              examples={item.examples}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default InputSection;
