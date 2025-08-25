import React from "react";

const testimonials = [
  {
    name: "Nick Willever",
    time: "1 day ago",
    text: "This is an excellent product, the documentation is excellent and helped me get things done more efficiently.",
    stars: "⭐⭐⭐⭐⭐",
    highlight: false,
  },
  {
    name: "Shailesh Kushwaha",
    time: "1 week ago",
    text: "I found solution to all my design needs from Creative Tim. I use them as a freelancer in my hobby projects for fun! And it's really affordable, very humble guys !!!",
    stars: "⭐⭐⭐⭐⭐",
    highlight: true,
  },
  {
    name: "Samuel Kamuli",
    time: "3 weeks ago",
    text: "Great product. Helped me cut the time to set up a site. I used the components within instead of starting from scratch. I highly recommend for developers who want to spend more time on the backend.!",
    stars: "⭐⭐⭐⭐⭐",
    highlight: false,
  },
];

const TestimonialSection = () => {
  return (
    <section className="bg-gray-50 py-16 px-6 md:px-16 text-center">
      {/* Header */}
      <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
        Trusted by over <br />
        <span className="text-blue-500">1,679,477+ web developers</span>
      </h2>
      <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
        Many Fortune 500 companies, startups, universities and governmental <br />
        institutions love Creative Tim's products.
      </p>

      {/* Testimonials */}
      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        {testimonials.map((t, index) => (
          <div
            key={index}
            className={`rounded-xl p-6 shadow-md text-left ${
              t.highlight
                ? "bg-gradient-to-r from-blue-500 to-blue-400 text-white scale-105 shadow-lg"
                : "bg-white text-gray-700"
            }`}
          >
            <h3 className="text-lg font-semibold">{t.name}</h3>
            <div
              className={`flex items-center text-sm mt-1 ${
                t.highlight ? "text-blue-100" : "text-gray-500"
              }`}
            >
              ⏱ {t.time}
            </div>
            <p className="mt-4 text-sm leading-relaxed">{`"${t.text}"`}</p>
            <div
              className={`flex items-center mt-4 space-x-1 text-lg ${
                t.highlight ? "text-yellow-300" : "text-gray-400"
              }`}
            >
              {t.stars}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TestimonialSection;
