import React from 'react';

export default function About() {
  return (
    <section className="about" id="about">
      <div className="about-content">
        <span className="section-tag">Who I Am</span>
        <h2>About Me</h2>
        <p>
          I'm a Master's graduate in Information Systems Technology and
          Science from the Lebanese University – Faculty of Technology.
          I'm passionate about software development, information systems,
          and cybersecurity, and currently enrolled in a Web Developer
          Training Program with UNRWA Digital Hub.
        </p>

        <div className="education-cards">
          <div className="edu-card">
            <div className="edu-icon">🎓</div>
            <h3>Lebanese University – Faculty of Technology</h3>
            <p>Master's in Information Systems Technology and Science</p>
          </div>
          <div className="edu-card">
            <div className="edu-icon">💻</div>
            <h3>UNRWA – Digital Hub</h3>
            <p>Web Developer Course (4 Months) – In Progress</p>
          </div>

          <div></div>
        </div>
      </div>
    </section>
  );
}
