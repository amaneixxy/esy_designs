import React from 'react'
import Testimonial from './Testimonial';
import Footer from './Footer';
import "./css/projects.css";

const About = () => {
  return (
    <>
    <div className="container about my-5">
        <div>
        <h1>About Me</h1>
        <p>Hello! I’m <b><i>Aman Bhadoria</i></b>, the founder and creative mind behind Esy Designs. With a background in graphic design and web development, I’m passionate about crafting visual stories that bring brands to life.I started my graphic design journey in 2022 and have gained 3 years of experience in this field so far. Throughout my career, I have predominantly engaged in project-based work,
         but I have also worked in full-time positions. Over the years, I’ve developed a strong foundation in HTML, CSS, JavaScript, React JS, Node JS 
          and PHP to create seamless web experiences. I love what I do and I do everything in my power to elevate myself to the highest level. Additionally, by adapting to design trends, I continue to develop myself every day.</p>
        </div>
    </div>
    <div className="container pt-5 services">
         <h1>Services</h1>
         <div className="row">
            <span></span>
            <div className="col-lg-4 col-10">
                <h2>
                Logo & Visual Identity Design
                </h2>
            </div>
            <div className="col-lg-7 col-10">
                <h6>
                Your brand’s identity is more than just a logo—it's the visual heartbeat of your business. At Esy Designs, we ensure that every design element enhances your brand’s story and resonates with your audience. Let’s build an identity that's not just seen but remembered.
                </h6>
            </div>
         </div>
         <div className="row">
            <span></span>
            <div className="col-lg-4 col-10">
                <h2>
                Social Media Design
                </h2>
            </div>
            <div className="col-lg-7 col-10">
               <h6>
               In the world of social media, first impressions matter. Our social media design services are crafted to elevate your brand’s online presence with visually striking graphics that engage and inspire. From captivating posts to cohesive profile aesthetics, Esy Designs ensures that every piece reflects your brand’s personality, attracting and retaining the attention of your target audience.
               </h6>
            </div>
         </div>
         <div className="row">
            <span></span>
            <div className="col-lg-4 col-10">
                <h2>
                Poster Design
                </h2>
            </div>
            <div className="col-lg-7 col-10">
               <h6>
               Make your message unforgettable with posters that demand attention. Whether for events, advertising, or personal projects, our posters combine compelling visuals with sharp typography to deliver your message with impact. Esy Designs ensures each poster is tailored to your needs and designed to leave a lasting impression on viewers, turning your ideas into powerful visual statements.
               </h6>
            </div>
         </div>
    </div>
    <div className="container py-5 my-5 home-test">
          <Testimonial />
    </div>
    <Footer/>
    </>
  )
}

export default About
