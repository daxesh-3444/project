import React from "react";

const DocumentationSection = () => {
  const bottomCards = [
    {
      icon: "🏳️",
      title: "Getting Started",
      description:
        "Check the possible ways of working with our product and the necessary files for building your own project.",
      linkText: "Let's start →",
      bgColor: "bg-blue-500",
      textColor: "text-white",
      descColor: "text-blue-100",
      linkColor: "text-white",
    },
    {
      icon: "🔧",
      title: "Plugins",
      description:
        "Get inspiration and have an overview about the plugins that we used to create the Material Kit.",
      linkText: "Read more →",
      bgColor: "bg-white",
      textColor: "text-gray-700",
      descColor: "text-gray-500",
      linkColor: "text-blue-500",
    },
    {
      icon: "🔲",
      title: "Components",
      description:
        "Material Kit is giving you a lot of pre-made components, that will help you to build UI's faster.",
      linkText: "Read more →",
      bgColor: "bg-white",
      textColor: "text-gray-700",
      descColor: "text-gray-500",
      linkColor: "text-blue-500",
    },
  ];

  return (
    <div className="bg-gray-50 min-h-screen flex flex-col items-center justify-center p-6">
      {/* Top Card with Background Image */}
      <div
        className="max-w-6xl w-full bg-gray-900 text-white rounded-2xl shadow-lg p-10 mb-8 bg-cover bg-center relative"
        style={{
          backgroundImage:
            "url('https://i.postimg.cc/fLKdL5hY/asset-64.jpg')",
        }}
      >
        {/* Overlay */}
        
        <div className="absolute inset-0 bg-black bg-opacity-50 rounded-2xl"></div>

        {/* Content */}
        <div className="relative z-10">
          <h3 className="text-lg font-semibold">Built by developers</h3>
          <h1 className="text-4xl font-extrabold mt-2">Complex Documentation</h1>
          <p className="mt-4 text-gray-200">
            From colors, cards, typography to complex elements, you will find the
            full documentation. Play with the utility classes and you will create
            unlimited combinations for our components.
          </p>
          <a
            href="#"
            className="inline-block mt-4 text-blue-400 hover:text-blue-300 transition"
          >
            Read docs →
          </a>
        </div>
      </div>

      {/* Bottom Cards using .map() */}
      <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-3 gap-6">
        {bottomCards.map((card, index) => (
          <div
            key={index}
            className={`${card.bgColor} ${card.textColor} rounded-2xl p-6 shadow-md`}
          >
            <div className="text-2xl mb-2">{card.icon}</div>
            <h2 className="text-xl font-bold">{card.title}</h2>
            <p className={`mt-2 ${card.descColor}`}>{card.description}</p>
            <a
              href="#"
              className={`inline-block mt-4 ${card.linkColor} font-medium hover:underline`}
            >
              {card.linkText}
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DocumentationSection;
