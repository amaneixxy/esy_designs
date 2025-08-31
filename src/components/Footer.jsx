import React from "react";
import Marquee from "react-fast-marquee";

const Footer = () => {
  return (
    <>
      <div className="container marquee">
        <div className="storybook-fix relative flex h-full max-h-96 min-h-72 w-full min-w-72 items-center justify-center overflow-hidden bg-background">
          <Marquee pauseOnHover>
            <h1>HELLO@ESYDESIGNS.IN</h1>
          </Marquee>
        </div>
        <span></span>
      </div>
      <div className="container footer">
        <div className="col-lg-4 col-8 content">
            <h5>Instagram</h5>
            <h5>Behance</h5>
            <h5>Twitter / X</h5>
        </div>
      </div>
    </>
  );
};

export default Footer;
