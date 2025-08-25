import React from "react";

const products = [
  { id: 1, name: "Laptop", price: 60000 },
  { id: 2, name: "Mobile", price: 15000 },
  { id: 3, name: "Tablet", price: 25000 },
];

function FilteredProductList() {
  const affordable = products.filter((item) => item.price < 60000);

  return (
    <div className="p-4">
      <h2 className="text-xl font-semibold mb-4">Affordable Products</h2>
      <ul className="space-y-2">
        {affordable.map((item) => (
          <li key={item.id} className="text-gray-700">
            {item.name} - ₹{item.price}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default FilteredProductList;
