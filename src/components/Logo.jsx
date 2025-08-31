import React from 'react'
import "./css/projectpage.css";


// Images Imported


// Wander Adventure
import w2 from "./images/wander/w2.jpg";
import w3 from "./images/wander/w3.jpg";
import w4 from "./images/wander/w4.jpg";
import w5 from "./images/wander/w5.jpg";
import w6 from "./images/wander/w6.jpg";
import w9 from "./images/wander/w9.jpg";
import w10 from "./images/wander/w10.jpg";
import w11 from "./images/wander/w11.jpg";
import w12 from "./images/wander/w12.jpg";


// Amber and Oak

import e1 from "./images/ember/E1.jpg";
import e2 from "./images/ember/E2.jpg";
import e3 from "./images/ember/E3.jpg";
import e4 from "./images/ember/E4.jpg";
import e5 from "./images/ember/E5.jpg";
import e6 from "./images/ember/E6.jpg";
import e7 from "./images/ember/E7.jpg";
import e8 from "./images/ember/E8.jpg";

// Green Thread

import gt1 from "./images/gt/gt1.jpg";
import gt2 from "./images/gt/gt2.jpg";
import gt3 from "./images/gt/gt3.jpg";
import gt4 from "./images/gt/gt4.jpg";
import gt5 from "./images/gt/gt5.jpg";
import gt6 from "./images/gt/gt6.jpg";
import gt7 from "./images/gt/gt7.jpg";
import gt8 from "./images/gt/gt8.jpg";
import gt9 from "./images/gt/gt9.jpg";


const Logo = () => {
  return (
    <>
        <div className="container-fluid logo-fluid">
            <div className="container logo-container">
                {/* Project 1 */}
                <h2>
                    <hr />   Wannder Adventure <hr />
                </h2>
               {/* comment */}
                <div className="row mb-5">
                    
                    <div className="col-lg-4 col-md-6 col-12 image-column">
                       <img src={w2} alt="" />               
                    </div>
                    <div className="col-lg-4 col-md-6 col-12 image-column">
                       <img src={w3} alt="" />               
                    </div>
                    <div className="col-lg-4 col-md-6 col-12 image-column">
                       <img src={w4} alt="" />               
                    </div>
                    <div className="col-lg-4 col-md-6 col-12 image-column">
                       <img src={w5} alt="" />               
                    </div>
                    <div className="col-lg-4 col-md-6 col-12 image-column">
                       <img src={w6} alt="" />               
                    </div>
                    <div className="col-lg-4 col-md-6 col-12 image-column">
                       <img src={w9} alt="" />               
                    </div>
                    <div className="col-lg-4 col-md-6 col-12 image-column">
                       <img src={w10} alt="" />               
                    </div>
                    <div className="col-lg-4 col-md-6 col-12 image-column">
                       <img src={w11} alt="" />               
                    </div>
                    <div className="col-lg-4 col-md-6 col-12 image-column">
                       <img src={w12} alt="" />               
                    </div>
                </div>
                {/* Project 2 */}
                <h2>
                    <hr />   Ember & Oak co.<hr />
                </h2>
                <div className="row">
                    
                    <div className="col-lg-4 col-md-6 col-12 image-column">
                       <img src={e1} alt="" />               
                    </div>
                    <div className="col-lg-4 col-md-6 col-12 image-column">
                       <img src={e2} alt="" />               
                    </div>
                    <div className="col-lg-4 col-md-6 col-12 image-column">
                       <img src={e3} alt="" />               
                    </div>
                    <div className="col-lg-4 col-md-6 col-12 image-column">
                       <img src={e4} alt="" />               
                    </div>
                    <div className="col-lg-4 col-md-6 col-12 image-column">
                       <img src={e5} alt="" />               
                    </div>
                    <div className="col-lg-4 col-md-6 col-12 image-column">
                       <img src={e6} alt="" />               
                    </div>
                    <div className="col-lg-4 col-md-6 col-12 image-column">
                       <img src={e7} alt="" />               
                    </div>
                    <div className="col-lg-4 col-md-6 col-12 image-column">
                       <img src={e8} alt="" />               
                    </div>
                </div>
                <h2>
                    <hr />  GreenThread co.<hr />
                </h2>
                <div className="row">
                    
                    <div className="col-lg-4 col-md-6 col-12 image-column">
                       <img src={gt1} alt="" />               
                    </div>
                    <div className="col-lg-4 col-md-6 col-12 image-column">
                       <img src={gt2} alt="" />               
                    </div>
                    <div className="col-lg-4 col-md-6 col-12 image-column">
                       <img src={gt3} alt="" />               
                    </div>
                    <div className="col-lg-4 col-md-6 col-12 image-column">
                       <img src={gt4} alt="" />               
                    </div>
                    <div className="col-lg-4 col-md-6 col-12 image-column">
                       <img src={gt5} alt="" />               
                    </div>
                    <div className="col-lg-4 col-md-6 col-12 image-column">
                       <img src={gt6} alt="" />               
                    </div>
                    <div className="col-lg-4 col-md-6 col-12 image-column">
                       <img src={gt7} alt="" />               
                    </div>
                    <div className="col-lg-4 col-md-6 col-12 image-column">
                       <img src={gt8} alt="" />               
                    </div>
                    <div className="col-lg-4 col-md-6 col-12 image-column">
                       <img src={gt9} alt="" />               
                    </div>
                </div>
            </div>
        </div>
    </>
  )
}

export default Logo
