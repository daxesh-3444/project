"use client";
import { useState } from "react";
import ProjectsGallery from './ProjectsGallery';

export default function PricingPlans() {
    const [isMonthly, setIsMonthly] = useState(true);

    const pricingData = [
        {
            name: "Starter",
            monthly: 29,
            yearly: 290,
            color: "bg-pink-500",
        },
        {
            name: "Growth Plan",
            monthly: 59,
            yearly: 590,
            color: "bg-blue-600",
        },
        {
            name: "Business",
            monthly: 139,
            yearly: 1390,
            color: "bg-pink-500",
        },
    ];

    return (
        <section className="bg-blue-50 py-20">
            <div className="max-w-7xl mx-auto px-4 text-center">
                {/* Title */}
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                    Great Affordable Pricing Plans
                </h2>
                <p className="text-gray-600 mt-3 max-w-xl mx-auto">
                    It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using.
                </p>

                {/* Toggle */}
                <div className="flex justify-center items-center gap-4 mt-6">
                    <span className="text-gray-700 font-medium">Bill Monthly</span>
                    <label className="relative inline-flex items-center cursor-pointer">
                        <input
                            type="checkbox"
                            value=""
                            className="sr-only peer"
                            onChange={() => setIsMonthly(!isMonthly)}
                        />
                        <div className="w-11 h-6 bg-gray-300 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600" />
                    </label>
                    <span className="text-gray-700 font-medium">Bill Annually</span>
                </div>

                {/* Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
                    {pricingData.map((plan, index) => (
                        <div
                            key={index}
                            className="bg-white rounded-xl shadow-md p-8 text-center hover:shadow-xl transition"
                        >
                            <h3 className="text-lg font-semibold text-gray-900 mb-2">
                                {plan.name}
                            </h3>
                            <p className="text-3xl font-bold text-gray-900">
                                ${isMonthly ? plan.monthly : plan.yearly}
                                <span className="text-base font-medium text-gray-500">
                                    /per {isMonthly ? "month" : "year"}
                                </span>
                            </p>
                            <p className="text-sm text-gray-500 mt-1 mb-5">
                                No credit card required
                            </p>
                            <button
                                className={`${plan.color} text-white w-full py-2 rounded-full font-medium hover:opacity-90 transition`}
                            >
                                Try for free
                            </button>
                            <ul className="text-sm text-gray-700 mt-5 space-y-2">
                                <li>400 GB Storage</li>
                                <li>Unlimited Photos & Videos</li>
                                <li>Exclusive Support</li>
                            </ul>
                            <p className="text-blue-600 font-medium mt-4">
                                7-day free trial
                            </p>
                        </div>
                    ))}
                </div>
            </div>
            <section className="text-center px-4 py-12">
                <h1 className="text-2xl sm:text-4xl font-bold text-gray-900 mb-4">Our Latest Projects</h1>
                <h5 className="text-base text-gray-600 max-w-2xl mx-auto mb-6">
                    It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using.
                </h5>
            </section>
            <ProjectsGallery />
            <section className="text-center px-4 py-12">
                <h1 className="text-2xl sm:text-4xl font-bold text-gray-900 mb-4">Client’s Testimonials
                </h1>
                <h5 className="text-base text-gray-600 max-w-2xl mx-auto mb-6">
                    It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using.
                </h5>
            </section>
        </section>
    );
}
