import React from "react";
import "./css/projects.css";
import Footer from "./Footer";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { Link } from "react-router-dom";

const Projects = () => {
  return (
    <>
      <div className="container-fluid p-fluid">
        <div className="container p-container slide-1">
          <div>
            <h1>LOGO / VISUAL IDENTITY </h1>
            <button className="contactButton project-button">
              <Link to="/logo">View Projects</Link>
            </button>
            <h1>
              <hr />
            </h1>
          </div>
        </div>
        <div className="container p-container slide-1">
          <div>
            <h1>SOCIAL MEDIA</h1>
            <button className="contactButton project-button">
              <a href="/">View Projects</a>
            </button>
            <h1>
              <hr />
            </h1>
          </div>
        </div>
        <div className="container p-container slide-1">
          <div>
            <h1>UiUx DESIGNS</h1>
            <button className="contactButton project-button">
              <Link to="/uiux">View Projects</Link>
            </button>
            <h1>
              <hr />
            </h1>
          </div>
        </div>
        <div className="container p-container slide-1">
          <div>
            <h1>WEB-DESIGNxDEVELOP PROJECTS</h1>
            <button className="contactButton project-button">
              <a href="/">View Projects</a>
            </button>
            <h1>
              <hr />
            </h1>
          </div>
        </div>


        {/* <div className="col-12">
        <svg
          id="Layer_1"
          data-name="Layer 1"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="-100 0 720.98 287.28"
        >
         <path
            class="cls-1"
            d="M.5,21.32v185.01c0,11.5,9.32,20.82,20.82,20.82h168.26c11.5,0,20.82,9.32,20.82,20.82v17.99c0,11.5,9.32,20.82,20.82,20.82h268.44c11.5,0,20.82-9.32,20.82-20.82V21.32c0-11.5-9.32-20.82-20.82-20.82H21.32C9.82.5.5,9.82.5,21.32Z"
          />
          <foreignObject x="10" y="10" width="80%" height="100">
             <div  className="col-10 in-svg">This is a div inside SVG</div>
           </foreignObject>
        </svg>

        </div> */}

        
        <Footer />
      </div>
    </>
  );
};

export default Projects;
