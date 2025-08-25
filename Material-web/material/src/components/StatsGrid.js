// src/components/StatsGrid.jsx
import React from "react";

const stats = [
  {
    id: 1,
    value: "300+",
    title: "Coded Elements",
    description: "From buttons, to inputs, navbars, alerts or cards, you are covered",
  },
  {
    id: 2,
    value: "100+",
    title: "Design Blocks",
    description: "Mix the sections, change the colors and unleash your creativity",
  },
  {
    id: 3,
    value: "41",
    title: "Pages",
    description: "Save 3-4 weeks of work when you use our pre-made pages for your website",
  },
];

const StatsGrid = () => {
  return (
    <div className="max-w-6xl mx-auto px-4">
      <div className="grid grid-cols-1 md:grid-cols-3 text-center divide-y md:divide-y-0 md:divide-x divide-gray-200">
        {stats.map((item) => (
          <div key={item.id} className="py-6 px-6">
            <h2 className="text-4xl font-extrabold text-blue-600">{item.value}</h2>
            <p className="mt-2 text-lg font-semibold text-gray-800">{item.title}</p>
            <p className="mt-1 text-gray-500">{item.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StatsGrid;
