import React from 'react';

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <p className="hero-greeting">Hello, welcome to my portfolio</p>
        <h1 className="hero-title">
          I'm <span className="highlight">Manar Hussein Sayyah</span>
        </h1>
        <p className="hero-subtitle">
          Web Developer &middot; Cybersecurity Enthusiast &middot; ML Learner
        </p>
        <div className="hero-buttons">
          <a href="#contact" className="btn btn-primary">Hire Me</a>
          <a
            href="https://github.com/manarsayyah"
            className="btn btn-secondary"
            target="_blank"
            rel="noreferrer"
          >
             
            Follow Me
          </a>
        </div>
      </div>
      <div className="scroll-indicator">
        <span></span>
      </div>
    </section>
  );
}
