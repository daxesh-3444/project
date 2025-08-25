import React from "react";
import DesignBlock from "./DesignBlock";
import Navigation from "./Navigation";
import InputSection from "./InputSection";
import AttentionGrid from "./AttentionGrid";
import ElementsGrid from "./ElementsGrid";
import AccountPageSection from "./AccountPageSection";

function Design() {
  return (
    <section className="py-20 bg-white ">
      {/* Top Label + Heading */}
      <div className="text-center mb-16 px-4">
        <span className="inline-block uppercase tracking-wide text-xs font-semibold bg-blue-100 text-blue-600 px-3 py-1 rounded-full mb-4">
          Infinite Combinations
        </span>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-800 mb-4">
          Huge collection of sections
        </h2>
        <p className="max-w-2xl mx-auto text-gray-500 text-sm sm:text-base">
          We have created multiple options for you to put together and customise
          into pixel perfect pages.
        </p>
      </div>

      {/* Body Layout */}
      <DesignBlock />
      {/* navigation blocks started */}
      <Navigation />
      {/* input areas */}
      <InputSection />
      {/* Attention Catchers */}
      <AttentionGrid />
      {/* Elements */}
      <ElementsGrid />

      {/* Bottom Label */}
      <AccountPageSection />
    </section>
  );
}

export default Design;
