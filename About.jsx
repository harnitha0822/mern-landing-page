import React from "react";

function Hero() {
  return (
    <section className="hero" id="home">
      <h1>Welcome to MERN Stack</h1>
      <p>
        Build modern web applications using <br />
        MongoDB, Express, React and Node.js.
      </p>
      <a href="#about" className="btn">Get Started</a>
    </section>
  );
}

export default Hero;
