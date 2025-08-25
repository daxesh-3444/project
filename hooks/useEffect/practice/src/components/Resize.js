
import React, { useState, useEffect } from 'react';

function Resize() {
  const [windowWidth, setWindowWidth] = useState(
    typeof window !== 'undefined' ? window.innerWidth : 0
  );

  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };
    console.log("Event listener added")

    window.addEventListener('resize', handleResize);

    return () => {
      console.log("Event listener removed")
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="text-center bg-white shadow-lg rounded-lg p-6">
        <h1 className="text-2xl font-semibold text-gray-800">
          Window width: <span className="text-blue-600">{windowWidth}px</span>
        </h1>
      </div>
    </div>
  );
}

export default Resize;
