import React from "react";

const Map = () => {
  const products = [
    {
      id: 1,
      name: "Laptop",
      price: 50000,
      description: "High performance laptop",
    },
    {
      id: 2,
      name: "Smartphone",
      price: 20000,
      description: "Latest Android device",
    },
    {
      id: 3,
      name: "Headphones",
      price: 3000,
      description: "Noise-cancelling headphones",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center py-10">
      <h1 className="text-3xl font-bold mb-8">Product List</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition duration-300"
          >
            <h2 className="text-xl font-semibold">{product.name}</h2>
            <p className="text-gray-500">{product.description}</p>
            <p className="text-blue-600 font-bold mt-2">₹{product.price}</p>
            <button className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
              Buy Now
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Map;
