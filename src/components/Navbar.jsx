import React, { useState } from "react";
import "./css/navbar.css";
import { Link } from "react-router-dom";
import logo from "./images/logo2.png";


const Navbar = () => {
  // State to handle the expanded menu for mobile view
  const [expanded, setExpanded] = useState(false);


  return (
    <>
      <div className="container">
        <nav className="navbar  navbar-expand-lg bg-body-black">
          <div className="container-fluid">
            <img className="logo" src={logo} alt="" />
            <div className="background navbar-toggler">
              <button
                className="menu__icon n-button "
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#navbarSupportedContent"
                aria-controls="navbarSupportedContent"
                aria-expanded="false"
                aria-label="Toggle navigation"
              >
                <span></span>
                <span></span>
                <span></span>
              </button>
            </div>
            <div
              className="collapse navbar-collapse"
              id="navbarSupportedContent"
            >
              <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
                <li className=" nav-item mx-5">
                  <Link
                    className="nav-link text-white active"
                    aria-current="page"
                    to="/"
                  >
                    Home
                  </Link>
                </li>
                <li className=" nav-item mx-5">
                  <Link className="nav-link text-white" to="/projects">
                    Project
                  </Link>
                </li>
                <li className=" nav-item mx-5">
                  <Link className="nav-link text-white" to="/about">
                    About
                  </Link>
                </li>
                <li className=" nav-item mx-5">
                  <Link className="nav-link text-white" to="/contact">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </nav>
      </div>
    </>
  );
};

export default Navbar;
