import React from 'react';
import './index.css';
import { Link } from 'react-router-dom';

function Nav() {
  return (<nav className="navbar navbar-expand-lg bg-light px-4 py-3 shadow-sm">
      <div className="container-fluid">
        <a className="navbar-brand fw-bold fs-3 " href="#">The Cleanic</a>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse justify-content-end d-flex gap-5" id="navbarNav">
          <ul className="navbar-nav gap-5">
            <li className="nav-item">
                <li><Link to="/plans">Plans</Link></li>
            </li>
            
            <li className="nav-item">
               <li><Link to="/services">Services</Link></li>
            </li>
            <li className="nav-item">
                <li><Link to="/about">About</Link></li>
            </li>
            <li className="nav-item">
               <li><Link to="/login">login</Link></li>
            </li>  
          </ul>
          <button className="btn btn-dark rounded-pill px-4" >Book Now</button>
        </div>
      </div>
    </nav>
  );
}

export default Nav;
