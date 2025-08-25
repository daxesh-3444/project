import React from "react";

const AccountPageSection = () => {
  const accountImages = [
    {
      src: "https://i.postimg.cc/GtZwg6kJ/asset-36.jpg",
      alt: "Signup Page",
    },
    {
      src: "https://i.postimg.cc/CxCTJPdk/asset-37.jpg",
      alt: "Reset Password",
    },
    {
      src: "https://i.postimg.cc/43BCRY63/asset-38.jpg",
      alt: "Login Page",
    },
  ];

  return (
    <section className="bg-gray-500 text-white py-16 px-6 md:px-16 relative">
      {/* Background Pattern */}
      <img
        className="absolute top-0 left-0 w-full h-full object-cover opacity-10 "
        src="/material-kit-pro-react/static/media/pattern-lines.d6471bac.svg"
        alt="background-pattern"
      />

      <div className="relative max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Account Pages for <br className="hidden md:block" />
          beautiful webapps
        </h2>

        <p className="text-gray-400 max-w-2xl mb-8">
          We created many examples for pages like Signup, Signin, Forgot
          Password, 2FA Authentication and so on. Just choose between a Basic
          Design, an illustration or a cover and you are good to go!
        </p>

        <div className="flex space-x-4 mb-10">
          <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded">
            VIEW PAGES
          </button>
          <button className="border border-gray-400 text-gray-300 hover:text-white px-6 py-3 rounded">
            VIEW SIGNUP PAGES
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {accountImages.map((item, index) => (
            <div
              key={index}
              className="bg-gray-800 rounded-lg overflow-hidden shadow-lg"
            >
              <img src={item.src} alt={item.alt} className="w-full h-auto" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AccountPageSection;
