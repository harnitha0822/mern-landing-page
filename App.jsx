import React from "react";

function About() {
  return (
    <section className="about" id="about">
      <h2>About MERN</h2>
      <p>
        MERN Stack is a JavaScript framework used to develop full stack
        applications. It combines four powerful technologies into one seamless
        development workflow.
      </p>
      <div className="cards">
        <div className="card">
          <h3>MongoDB</h3>
          <p>NoSQL database for storing application data in a flexible, JSON-like format.</p>
        </div>
        <div className="card">
          <h3>Express</h3>
          <p>Lightweight Node.js framework for building robust REST APIs quickly.</p>
        </div>
        <div className="card">
          <h3>React</h3>
          <p>Frontend library for building fast, component-based user interfaces.</p>
        </div>
        <div className="card">
          <h3>Node.js</h3>
          <p>JavaScript runtime that powers the server-side of your application.</p>
        </div>
      </div>
    </section>
  );
}

export default About;
