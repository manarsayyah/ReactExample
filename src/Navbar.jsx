import React from 'react';

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-logo">Manar Image <span className="dot">.</span></div>
      <div className="nav-links">
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
      </div>
    </nav>
  );
}
