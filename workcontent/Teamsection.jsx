"use client";
import Image from "next/image";
import { FaFacebookF, FaTwitter, FaLinkedinIn } from "react-icons/fa";

export default function TeamSection() {
  const team = [
    {
      name: "Matheus Ferrero",
      role: "Product Manager",
      image: "/p-1.jpg",
    },
    {
      name: "Eva Hudson",
      role: "Product Designer",
      image: "/p-2.jpg",
    },
    {
      name: "Jackie Sanders",
      role: "Web Designer",
      image: "/p-3.jpg",
    },
  ];

  return (
    <section className="relative bg-[#f8fbfe] py-20 px-4 overflow-hidden">
      {/* Background Animated Shapes */}
      <div className="absolute top-8 left-10 w-8 h-8 border-4 border-blue-600 rounded-full animate-spin-slow"></div>
      <div className="absolute top-1/4 right-10 w-0 h-0 border-l-[16px] border-r-[16px] border-b-[28px] border-l-transparent border-r-transparent border-b-pink-500 animate-bounce-slow rotate-45"></div>

      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-3xl sm:text-4xl font-bold text-gray-800">
          Meet With Our Creative <br />
          Dedicated Team
        </h2>
        <p className="text-gray-500 mt-4 max-w-xl mx-auto">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. In convallis tortor eros. Donec vitae tortor lacus. Phasellus aliquam ante in maximus.
        </p>

        {/* Team Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mt-16">
          {team.map((member, idx) => (
            <div key={idx} className="group relative rounded overflow-hidden shadow-md">
              <Image
                src={member.image}
                alt={member.name}
                width={400}
                height={400}
                className="w-full h-auto object-cover"
              />

              {/* Hover Social Links */}
              <div className="absolute inset-0 bg-gradient-to-t from-indigo-600 via-indigo-600/80 to-transparent flex items-end justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="flex gap-4 py-4">
                  <a href="#" className="text-white text-sm hover:text-gray-200"><FaFacebookF /></a>
                  <a href="#" className="text-white text-sm hover:text-gray-200"><FaTwitter /></a>
                  <a href="#" className="text-white text-sm hover:text-gray-200"><FaLinkedinIn /></a>
                </div>
              </div>

              {/* Name and Role */}
              <div className="mt-4 text-center">
                <h4 className="text-lg font-semibold text-gray-800">{member.name}</h4>
                <p className="text-sm text-gray-500">{member.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
