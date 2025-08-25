import React from 'react'
import { useNavigate } from "react-router-dom";

const Home = () => {


  const navigate = useNavigate();
  function handleclick() {
    navigate("/dashbord");

  }
  return (
    <div>About page
      <button onClick={handleclick}>Move to dashboard page</button>
    </div>
  )
}

export default Home