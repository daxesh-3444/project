import React from "react";

const logos = [
  {
    alt: "Apple",
    src: "https://demos.creative-tim.com/material-kit-pro-react/static/media/logo-apple.f9c2682e.svg",
  },
  {
    alt: "Facebook",
    src: "https://demos.creative-tim.com/material-kit-pro-react/static/media/logo-facebook.106d2ac0.svg",
  },
  {
    alt: "NASA",
    src: "https://demos.creative-tim.com/material-kit-pro-react/static/media/logo-nasa.c5d11f88.svg",
  },
  {
    alt: "Vodafone",
    src: "https://demos.creative-tim.com/material-kit-pro-react/static/media/logo-vodafone.b3e8486c.svg",
  },
  {
    alt: "DigitalOcean",
    src: "https://demos.creative-tim.com/material-kit-pro-react/static/media/logo-digitalocean.a1f147b0.svg",
  },
];

const Logo = () => {
  return (
    <section className="bg-gray-50 py-8 px-6 md:px-16">
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-8 items-center justify-items-center text-gray-400">
        {logos.map((logo, index) => (
          <div className="flex items-center" key={index}>
            <img src={logo.src} alt={logo.alt} className="w-72 h-72" />
          </div>
        ))}
      </div>
    </section>
  );
};

export default Logo;
