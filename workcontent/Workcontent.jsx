// components/WorkSection.jsx

"use client";
import Image from "next/image";
import { useRef } from "react";

export default function Workcontent() {
  const navRef = useRef(null);

  const scrollToNavbar = () => {
    const navbar = document.getElementById("navbar");
    if (navbar) {
      navbar.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center gap-10">
        {/* Left - Images */}
        <div className="grid grid-cols-2 gap-4 max-w-sm">
          <Image
            src="/about-01.webp"
            alt="img1"
            width={700}
            height={500}
            className="rounded-lg col-span-2"
          />
          <Image
            src="/about-02.webp"
            alt="img2"
            width={350}
            height={250}
            className="rounded-lg"
          />
          <Image
            src="/about-03.webp"
            alt="img3"
            width={350}
            height={250}
            className="rounded-lg"
          />
        </div>

        {/* Right - Content */}
        <div className="max-w-xl">
          <p className="text-blue-600 font-semibold mb-2">Why Choose Us</p>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 leading-snug mb-4">
            Next.js Template with <br /> Powerful Integrations
          </h2>
          <p className="text-gray-600 mb-6">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Nam autem, velit, sint nostrum, atque ipsam beatae voluptate sapiente eveniet delectus soluta sed magni dolorem tempora error accusantium vitae id aliquam. Assumenda repellendus odio tempore corporis laboriosam. Doloribus obcaecati hic saepe neque praesentium, dicta consectetur, aut non magni dignissimos, nobis minus itaque earum quis architecto! Molestias facere nemo fugit et tempore.
          </p>
          <button
            onClick={scrollToNavbar}
            className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition"
          >
            SEE HOW WE WORK
          </button>
        </div>
      </div>
    </section>
  );
}
