import { useState, useRef } from 'react';
import './App.css';

function App() {
  const [count, setCount] = useState(0);
  const val = useRef(0);

  const btnRef = useRef();

  function handleIncrement() {
    val.current = val.current + 1;
    console.log('Value of val: ', val.current);
    setCount(count + 1);
  }

  function changeColor() {
    btnRef.current.style.backgroundColor = 'blue';
  }

  const [time, setTime] = useState(0);
  const timerRef = useRef(null);

  function startTimer() {
    if (!timerRef.current) {
      timerRef.current = setInterval(() => {
        setTime((time) => time + 1);
      }, 1000);
    }
  }

  function stopTimer() {
    clearInterval(timerRef.current);
    timerRef.current = null;
  }

  function resetTimer() {
    stopTimer();
    setTime(0);
  }

  return (
    <div style={{ padding: '20px' }}>
      {/* <h1>StopWatch: {time} seconds</h1>
      <button onClick={startTimer}>Start</button>
      <br /> <br />
      <button onClick={stopTimer}>Stop</button>
      <br /> <br />
      <button onClick={resetTimer}>Reset</button> */}

      <br />
      <br />
      <button ref={btnRef} onClick={handleIncrement}>
        Increment
      </button>
      <br />
      <br />
      <button onClick={changeColor}>Change Color of 1st Button</button>

      <br />
      <br />
      <div>Count: {count}</div>
    </div>
  );
}

export default App;
