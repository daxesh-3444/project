"use client";
import Image from "next/image";

export default function ProjectsGallery() {
  const gallery = [
    { img: "/project-01.webp", title: "UI Showcase", subtitle: "App Design" },
    { img: "/project-02.webp", title: "Mobile Ready", subtitle: "Device UI" },
    { img: "/project-03.webp", title: "Modern Layout", subtitle: "Web Projects" },
    { img: "/project-04.webp", title: "Responsive App", subtitle: "UX Design" },
  ];

  return (
    <section className="px-4 py-6 max-w-4xl mx-auto">
      <div className="grid grid-cols-2 sm:grid-cols-2 gap-4 justify-items-center">
        {gallery.map((item, idx) => (
          <div
            key={idx}
            className="relative group overflow-hidden rounded-md shadow-md w-36 h-40 sm:w-44 sm:h-48 transition-all duration-500"
          >
            <Image
              src={item.img}
              alt={item.title}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col items-center justify-center text-white text-center px-1">
              <h3 className="text-xs font-semibold">{item.title}</h3>
              <p className="text-[10px] mb-1">{item.subtitle}</p>
              <button className="w-5 h-5 text-xs flex items-center justify-center bg-blue-600 rounded-full hover:bg-blue-700 transition duration-300">
                →
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
