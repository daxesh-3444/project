// components/FeatureGrid.jsx

import {
  FaChartBar,
  FaLayerGroup,
  FaDatabase,
  FaRocket,
  FaCogs,
  FaSyncAlt,
} from "react-icons/fa";

export default function FeatureGrid() {
  const features = [
    {
      icon: <FaChartBar className="text-blue-600 text-3xl mb-3" />,
      title: "Crafted for Startups",
      desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. In convallis tortor.",
    },
    {
      icon: <FaLayerGroup className="text-blue-600 text-3xl mb-3" />,
      title: "Pre-built Pages",
      desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. In convallis tortor.",
    },
    {
      icon: <FaDatabase className="text-blue-600 text-3xl mb-3" />,
      title: "All Essential Sections",
      desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. In convallis tortor.",
    },
    {
      icon: <FaRocket className="text-blue-600 text-3xl mb-3" />,
      title: "Speed Optimized",
      desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. In convallis tortor.",
    },
    {
      icon: <FaCogs className="text-blue-600 text-3xl mb-3" />,
      title: "Fully Customizable",
      desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. In convallis tortor.",
    },
    {
      icon: <FaSyncAlt className="text-blue-600 text-3xl mb-3" />,
      title: "Regular Updates",
      desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. In convallis tortor.",
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 text-center">
        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
          An Amazing Next.js Boilerplate
        </h2>
        <p className="text-gray-500 mb-12">
          With All Essential Integrations – DB, Auth, Payment, Sanity, MDX, and more
        </p>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 text-left">
          {features.map((feature, index) => (
            <div
              key={index}
              className="p-6 rounded-lg hover:shadow-xl transition border text-center"
            >
              <div className="flex justify-center">{feature.icon}</div>
              <h4 className="text-lg font-semibold text-gray-800 mb-2 mt-2">{feature.title}</h4>
              <p className="text-sm text-gray-500">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
