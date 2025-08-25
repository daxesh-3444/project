import logo from "./logo.svg";
import { useState } from "react";
import "./App.css";

function App() {
  function handleClick() {
    alert("i am Clicked");
  }
  function handleMousehover() {
    alert("pragraph pe mouse leke aaye ho");
  }
  function handleInputChange(e) {
    // console.log("Input me Value change hui he");
    console.log(" value till now", e.target.value);
  }
  
  function handleSubmit(e) {
    e.preventDefault();
    // i am waiting my  custom behaviour down
    alert("form submit kardu kya ")
  }
  return (
    <div>

<button onChange={handleClick}> 
  Click me
</button>



      {/* <form onChange={handleSubmit}>
        <input type="text" onChange={handleInputChange}/>
        <button type='submit'>
          Submit
        </button>
      </form> */}

      {/* <p onMouseOver={ handlemousehover} style={{ border: "2px solid red" }}>
        i am paragraph
      </p>
      <button onClick={handleclick}>Click me</button> */}
    </div>
  );
}

export default App;
