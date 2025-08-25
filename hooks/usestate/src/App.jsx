// import React from 'react';
// import Card from './componenets/Card';
// import { useState } from 'react';
// import Nav1 from './componenets/Nav1';
// import Map from './componenets/Map';


// function App() {
//   // create state
//   // manage state
//   // change state
//   // sabhi child me state ko sync karwadunga
//     const [name, setName] = useState('');
//   return (
  
//     <div>
//       <Map /> 
//       <br /> <br /> <br />

//       <Card titale="Card1" name={name} setname={setName} />
//        <Card titale="Card2" name={name} setname={setName} />
//       {/* <p>I am inside  parent components and value  od name is : {name}</p> */}
//       <Nav1 />
//     </div>
//   );
// }

// export default App;



import './App.css';
import { useState, useEffect } from 'react';

function App() {

  const [count, setCount] = useState(0);
  const [countArray, setCountArray] = useState([]);

  const handleIncrement = () => {
    setCount(count + 1);
    setCountArray(prev => [...prev, count + 1]);
  };

  useEffect(() => {
    console.log(countArray.length);
  }, [countArray]);

  const handleDecrement = () => {
    if (count > 0) {
      setCount(count - 1);
    }
  }


  return (
    <div className="App" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100vh', position: 'relative' }}>
      {/* {countArray.length > 0 && (
        <div className="count-display">
          <h2>Counter</h2>
          <span style={{ fontSize: '2rem', minWidth: '40px', textAlign: 'center' }}>{countArray.length}</span>
        </div>
      )} */}

      <div className="boxes-container">
        {countArray.map((item, idx) => (
          <div className="box" key={idx} style={{ backgroundColor: 'red', padding: '10px', border: '1px solid black', margin: '10px', width: '100px', height: '100px' }}>Counter-{item}</div>
        ))}
      </div>

      <div className="button-group-bottom-right">
        <button style={{ fontSize: '2rem', width: '50px', height: '50px' }} onClick={handleDecrement}>-</button>
        <button style={{ fontSize: '2rem', width: '50px', height: '50px' }} onClick={handleIncrement}>+</button>
      </div>
    </div>
  );
}

export default App;

