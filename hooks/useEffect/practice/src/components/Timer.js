import React, { useState, useEffect } from 'react';

function Timer() {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const intervalId = setInterval(() => {
        console.log("setInterval executed");
      setSeconds(prevSeconds => prevSeconds + 1);
    }, 1000);

    return () => {
        console.log("TIme to stop");
      clearInterval(intervalId);
    };
  }, []);

//   it will run only on first render

  return (
    <div>
      <h1>Seconds: {seconds}</h1>
    </div>
  );
}

export default Timer;
