import React, { useEffect, useRef } from "react";

const NumberSection = () => {
  const countersRef = useRef([]);

  useEffect(() => {
    const counters = countersRef.current;

    counters.forEach(counter => {
      const target = +counter.getAttribute("data-target");
      let count = 0;
      const increment = target / 100;

      function updateCounter() {
        if (count < target) {
          count += increment;
          counter.innerText = Math.ceil(count);
          requestAnimationFrame(updateCounter);
        } else {
          counter.innerText = target;
        }
      }

      updateCounter();
    });
  }, []);

  return (
    <section className="py-16 bg-white">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 text-center" data-aos="fade-up" data-aos-delay="100">
        
        {/* Clients */}
        <div>
          <h2
            className="text-4xl font-bold text-gray-800"
            data-target="232"
            ref={(el) => (countersRef.current[0] = el)}
          >
            0
          </h2>
          <div className="w-8 h-0.5 bg-blue-500 mx-auto my-3"></div>
          <p className="text-gray-500 text-lg">Clients</p>
        </div>

        {/* Projects */}
        <div>
          <h2
            className="text-4xl font-bold text-gray-800"
            data-target="521"
            ref={(el) => (countersRef.current[1] = el)}
          >
            0
          </h2>
          <div className="w-8 h-0.5 bg-blue-500 mx-auto my-3"></div>
          <p className="text-gray-500 text-lg">Projects</p>
        </div>

        {/* Hours Of Support */}
        <div>
          <h2
            className="text-4xl font-bold text-gray-800"
            data-target="1453"
            ref={(el) => (countersRef.current[2] = el)}
          >
            0
          </h2>
          <div className="w-8 h-0.5 bg-blue-500 mx-auto my-3"></div>
          <p className="text-gray-500 text-lg">Hours Of Support</p>
        </div>

        {/* Workers */}
        <div>
          <h2
            className="text-4xl font-bold text-gray-800"
            data-target="32"
            ref={(el) => (countersRef.current[3] = el)}
          >
            0
          </h2>
          <div className="w-8 h-0.5 bg-blue-500 mx-auto my-3"></div>
          <p className="text-gray-500 text-lg">Workers</p>
        </div>
      </div>
    </section>
  );
};

export default NumberSection;
