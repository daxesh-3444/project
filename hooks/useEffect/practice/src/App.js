import "./App.css";
import Logger from "./components/Logger";
import { useState, useEffect } from "react";
import Timer from "./components/Timer";
import DataFetcher from "./components/DataFetcher";
import Resize from "./components/Resize";
import MultiEffect from "./components/MultiEffect";
import Nav2 from "./components/Nav2";

function App() {
  // const [count, SetCount] = useState(0);
  // const [total, SetTotal] = useState(1);
  // first->side effect funtion
  // second->clean up function
  // third-> comma separated dep list

  // variation : 1
  // runs on every render

  // useEffect(() => {
  //   alert("i will run on each render")

  // })

  // variation : 2
  // that runs only first render

  // useEffect(() => {
  //   alert("i will run only on first render")
  // },[])

  // / variation : 3
  // useEffect(() => {
  //   alert("i will run every time when countn is upadated ")
  // },[count])

  // variation : 4
  // multiple dependencies
  // useEffect(() => {
  //   alert("i will run every time when countn is upadated ")
  // },[total,count])

  // variation : 5
  // lets add a clean up function
  // useEffect(() => {
  //   alert(" count is upadated ");
  //   return () => {
  //     alert("count is unmounted from ui");
  //   };
  // }, [count]);

  // function handleClick() {
  //   SetCount(count + 1);
  //   SetTotal(total + 1);
  // }

  return (
    <div>


      {/* <Logger/> */}

      {/* <Timer /> */}

      
      {/* <DataFetcher /> */}

      {/* <Resize /> */}

       <MultiEffect />
       
       {/* <Nav2 /> */}




      {/* <button onClick={handleClick}>upadate Count</button>
      <br />
      Count is: {count} <br />
      <button onClick={handleClick}>upadate Count</button>
      <br />
      total is: {total} */}




    </div>
  );
}

export default App;
