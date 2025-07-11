"use client";

import { useState } from "react";
import Image from "next/image";

const testimonials = [
  {
    name: "Devid Smith",
    position: "Founter @democompany",
    image: "/person-1.webp",
    quote:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. In dolor diam, feugiat quis enim sed, ullamcorper semper ligula. Mauris consequat justo volutpat.",
  },
  {
    name: "Sara Johnson",
    position: "Designer @pixlworks",
    image: "/person-2.jpg",
    quote:
      "Pellentesque ac bibendum tortor. Vivamus pulvinar, augue id lacinia laoreet, purus urna elementum felis, sed bibendum justo turpis in augue.",
  },
  {
    name: "Rahul Mehta",
    position: "CTO @innovatech",
    image: "/person-3.jpg",
    quote:
      "Donec tincidunt, nibh vel lobortis placerat, nunc elit fermentum nulla, ut fermentum felis lorem nec sapien. Integer vitae nunc ac justo.",
  },
  {
    name: "Emily Turner",
    position: "Manager @webflow",
    image: "/person-4.jpg",
    quote:
      "Aenean malesuada justo vel dui scelerisque, a efficitur purus tincidunt. Nulla eget nibh nec neque porttitor rutrum. Cras facilisis sapien a tincidunt.",
  },
  {
    name: "Ali Khan",
    position: "CEO @startbridge",
    image: "/person-5.jpg",
    quote:
      "Mauris vitae ex vel magna consequat placerat. Aliquam erat volutpat. Suspendisse blandit, velit ac rhoncus convallis, justo nulla blandit felis.",
  },
];

export default function TestimonialTabs() {
  const [activeIndex, setActiveIndex] = useState(0);

  const { name, position, image, quote } = testimonials[activeIndex];

  return (
    <div className="bg-white px-4 py-12 max-w-4xl mx-auto rounded-xl shadow-xl">
      <div className="flex flex-col md:flex-row items-center gap-8">
        <div className="flex-shrink-0">
          <Image
            src={image}
            alt={name}
            width={220}
            height={220}
            className="rounded-md object-cover"
          />
        </div>

        <div className="flex-1 relative">
          <p className="text-5xl text-blue-400 absolute -top-4 left-0">“</p>
          <p className="text-gray-600 italic mb-6 mt-4">{quote}</p>

          <div>
            <p className="font-semibold text-sm text-gray-900">{name}</p>
            <p className="text-xs text-gray-500">{position}</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex justify-center mt-8 gap-4">
        <button
          onClick={() =>
            setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
          }
          className="w-8 h-8 border rounded-full flex items-center justify-center text-lg hover:bg-gray-100"
        >
          ←
        </button>
        <button
          onClick={() => setActiveIndex((prev) => (prev + 1) % testimonials.length)}
          className="w-8 h-8 border rounded-full flex items-center justify-center text-lg hover:bg-gray-100"
        >
          →
        </button>
      </div>
    </div>
  );
}
