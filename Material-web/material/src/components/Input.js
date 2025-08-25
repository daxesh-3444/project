// src/components/Input.js
import React from "react";

const Input = ({ image, title, examples }) => {
  return (
    <a
      href="#testimonials"
      className="group bg-white rounded-2xl shadow-md hover:shadow-xl transition overflow-hidden block"
    >
      <div className="w-full h-40 bg-gray-200">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transform transition-transform duration-500 group-hover:scale-110"
        />
      </div>
      <div className="p-6 text-center transform transition-transform duration-500 group-hover:-translate-y-1">
        <h4 className="font-semibold text-lg text-gray-800 group-hover:text-blue-600">
          {title}
        </h4>
        <p className="text-gray-500 text-sm mt-1">{examples} Examples</p>
      </div>
    </a>
  );
};

export default Input;
