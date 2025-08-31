import React from "react";

function Testimonials(props) {
    return (
       <>
       <div className="container">
       <div id="carouselExampleIndicators" className="carousel slide" data-bs-ride="carousel">
  <div className="carousel-indicators my-2">
    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="0" className="active" aria-current="true" aria-label="Slide 1"></button>
    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="1" aria-label="Slide 2"></button>
    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="2" aria-label="Slide 3"></button>
    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="3" aria-label="Slide 4"></button>
  </div>
  <div className="carousel-inner">
    <div className="carousel-item  active">
        <h6>Ankita Sharma</h6>
        <span></span>
       <div className="col-12 test-para">
       <div className="col-6 my-5">
       <p>"Working with Esy Designs was a game-changer for our brand. 
        They took the time to understand our vision and created a brand identity that truly resonates with our audience. The logo and visuals are simply stunning!"</p>
       </div>
       </div>
        
    </div>
    <div className="carousel-item ">
        <h6>Rahul Mehta</h6>
        <span></span>
       <div className="col-12 test-para">
       <div className="col-6 my-5">
       <p>
        "Esy Designs brought our brand to life! Their creative process was seamless, and they delivered designs that exceeded our expectations. The team’s attention to detail and professionalism made all the difference."</p>
       </div>
       </div>
        
    </div>
    <div className="carousel-item ">
        <h6>Priya Nair</h6>
        <span></span>
       <div className="col-12 test-para">
       <div className="col-6 my-5">
       <p>"We approached Esy Designs for a complete rebrand of our online store, and the results were incredible! The new logo and visual identity have not only elevated our brand but also helped boost customer engagement. Highly recommended!"</p>
       </div>
       </div>
        
    </div>
    <div className="carousel-item">
        <h6>Vikram Jain</h6>
        <span></span>
       <div className="col-12 test-para">
       <div className="col-6 my-5">
       <p>"As a marketer, I needed a design partner who could bring fresh ideas and deliver exceptional quality—and Esy Designs did just that. The team is collaborative, creative, and always on time!"
       </p>
       </div>
       </div>
        
    </div>
    
  </div>
  <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="prev">
    <span className="carousel-control-prev-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Previous</span>
  </button>
  <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="next">
    <span className="carousel-control-next-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Next</span>
  </button>
</div>
       </div>
       </>
    )
};
export default Testimonials;