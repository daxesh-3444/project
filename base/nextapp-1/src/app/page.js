"use client"; // Required if any sub-component uses hooks

import Image from "next/image";

// Importing all your components
import Feature from "../components/Feature";
import Workcontent from "../components/Workcontent";
import FeatureGrid from "../components/FeatureGrid";
import PricingPlans from "../components/PricingPlans";
import TestimonialTabs from "../components/TestimonialTabs";

export default function Home() {
  return (
    <div className="w-full px-4 py-12 bg-gray-50">
      {/* Hero Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center max-w-7xl mx-auto">
        
        {/* Left Content */}
        <div>
          <h1 className="text-3xl md:text-5xl font-bold text-gray-800 mb-4">
            Next.js SaaS Boilerplate Template with Landing Page
          </h1>
          <p className="text-gray-600 text-base md:text-lg mb-6">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque fringilla magna mauris. Nulla fermentum viverra sem eu rhoncus consequat varius nisi quis, posuere magna.
          </p>
          <button className="px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition">
            Get Started Now
          </button>
        </div>

        {/* Right Image */}
        <div className="w-full">
          <Image
            src="/hero1.webp"
            alt="Hero Image"
            width={500}
            height={500}
            className="w-full h-auto bg-blue-700 rounded-3xl object-cover"
            priority
          />
        </div>
      </div>

      {/* Other Sections */}
      <Feature />
      <Workcontent />
      <FeatureGrid />
      <PricingPlans />
      <TestimonialTabs />
    </div>
  );
}
