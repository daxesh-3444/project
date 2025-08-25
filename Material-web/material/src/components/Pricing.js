import React from "react";

const plans = [
  {
    title: "Freelancer",
    price: "$79",
    description: "Good for a personal or client web/mobile app.",
    features: [
      "✔ Complete documentation",
      "✔ Full code",
      "✔ Projects - 1",
      "✔ Team Size - 1",
      "✔ Support",
      "✔ Free Updates - 6 months",
    ],
    highlighted: false,
  },
  {
    title: "Startup",
    price: "$149",
    description: "Build your startup or client web/mobile app.",
    features: [
      "✔ Complete documentation",
      "✔ Full code",
      "✔ Projects - 1",
      "✔ Team Size - up to 5",
      "✔ Support",
      "✔ Free Updates - 12 months",
    ],
    highlighted: false,
  },
  {
    title: "Company",
    price: "$249",
    description: "Perfect for web/mobile apps or SaaS projects.",
    features: [
      "✔ Complete documentation",
      "✔ Full code",
      "✔ Use in SaaS",
      "✔ Projects - unlimited",
      "✔ Team Size - up to 20",
      "✔ Priority Support",
      "✔ Free Updates - 12 months",
    ],
    highlighted: true,
  },
  {
    title: "Enterprise",
    price: "$599",
    description: "Deploy large-scale projects which include redistribution rights.",
    features: [
      "✔ Complete documentation",
      "✔ Full code",
      "✔ Use in SaaS",
      "✔ Projects - unlimited",
      "✔ Team Size - more than 20",
      "✔ Priority Support",
      "✔ Free Updates - 12 months",  
    ],
    highlighted: false,
  },
];

const Pricing = () => {
  return (
    <section className="bg-gradient-to-b from-blue-500 to-blue-400 py-16 px-6 md:px-16 text-center">
      {/* Header */}
      <div className="mb-12">
        <span className="bg-black text-white text-xs px-4 py-1 rounded-full uppercase tracking-wide">
          Pricing
        </span>
        <h2 className="text-3xl md:text-4xl font-bold text-white mt-4">
          Ready to get Material Kit?
        </h2>
        <p className="text-blue-100 mt-2 max-w-2xl mx-auto">
          Based on the license you get, you will have direct access to our team
          of developers who built the product.
        </p>
      </div>

      {/* Pricing Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-10">
        {plans.map((plan, index) => (
          <div
            key={index}
            className={`rounded-xl shadow-lg p-8 text-left ${
              plan.highlighted ? "bg-gray-900 text-white" : "bg-white"
            }`}
          >
            <h3
              className={`text-xl font-semibold ${
                plan.highlighted ? "" : "text-gray-800"
              }`}
            >
              {plan.title}
            </h3>
            <p
              className={`text-sm mt-2 ${
                plan.highlighted ? "text-gray-300" : "text-gray-500"
              }`}
            >
              {plan.description}
            </p>
            <p
              className={`text-3xl font-bold mt-4 ${
                plan.highlighted ? "" : "text-gray-800"
              }`}
            >
              {plan.price}
            </p>
            <button
              className={`mt-4 px-6 py-2 rounded-md ${
                plan.highlighted
                  ? "bg-white text-black hover:bg-gray-200"
                  : "bg-gray-900 text-white hover:bg-gray-700"
              }`}
            >
              BUY NOW
            </button>
            <ul
              className={`mt-6 space-y-2 text-sm ${
                plan.highlighted ? "text-gray-300" : "text-gray-600"
              }`}
            >
              {plan.features.map((feature, idx) => (
                <li key={idx}>{feature}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Bottom Section */}
      <section className="bg-gray-50 py-12 px-6 md:px-16 text-center mt-12">
        {/* Payment Info */}
        <p className="text-gray-500 text-sm">
          <span className="mr-2">🔒</span> Secured Payment by{" "}
          <span className="font-semibold">2Checkout</span> with:
        </p>

        {/* VAT Info */}
        <p className="text-gray-400 text-sm mt-4">
          <span className="font-semibold text-gray-600">Info:</span> If you are
          a Registered Company inside the European Union you will be able to
          add your VAT ID after you press "Buy Now".
        </p>

        {/* Support Message + Buttons */}
        <div className="grid grid-cols-1 md:grid-cols-2 mt-14 gap-12 md:gap-48">
          <div className="mt-12">
            <h2 className="text-2xl font-bold text-gray-800">
              Thank you for your support!
            </h2>
            <p className="text-gray-500 mt-2">We deliver the best web products</p>
          </div>

          <div className="mt-8 flex justify-center gap-4">
            <button className="bg-sky-500 hover:bg-sky-600 text-white font-semibold px-6 py-2 rounded-md">
              TWEET
            </button>
            <button className="bg-blue-700 hover:bg-blue-800 text-white font-semibold px-6 py-2 rounded-md">
              SHARE
            </button>
            <button className="bg-red-600 hover:bg-red-700 text-white font-semibold px-6 py-2 rounded-md">
              PIN IT
            </button>
          </div>
        </div>
      </section>
    </section>
  );
};

export default Pricing;
