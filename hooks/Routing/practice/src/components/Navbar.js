import React from "react";
import Home from "./Home";
import About from "./About";
import Dashbord from "./Dashbord";
import { Link } from "react-router-dom";
const Navbar = () => {
  return (
    <div>
      <nav>
        <ul>
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/About">
              About
            </Link>
          </li>
          <li>
            <Link to="/dashbord">
              Dashbord
            </Link>
          </li>
        </ul>
      </nav>
    </div>
  );
}

export default Navbar;
