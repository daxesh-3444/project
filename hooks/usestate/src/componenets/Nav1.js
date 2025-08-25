import React, { useState } from 'react';

function Nav1() {
  const [color, setColor] = useState("red");

  const [car, setCar] = useState({
    name: "bmw",
    color: "red",
    price: "10000"
  });

  // Only change color
  const changeCarColor = () => {
    setCar((car) => ({
      ...car,
      color: "blue"
    }));
  };

  // Change all details
  const changeAllCarDetails = () => {
    setCar({
      name: "maruti",
      color: "blue",
      price: "20000"
    });
  };

  return (
    <div style={{ margin: "40px" }}>
      <h1 className='text-center'>useState</h1>

      <h1>This is color: {color}</h1>
      <button onClick={() => setColor("blue")}>Submit</button>

      <div className='text-center'>
        <h1>My car name is {car.name}</h1>
        <h2>It is {car.color} and price is {car.price}</h2>

        <button onClick={changeCarColor}>Change Only Color</button> <br/> <br/>
        <button onClick={changeAllCarDetails}>Change All Details</button>
      </div>
    </div>
  );
}

export default Nav1;
