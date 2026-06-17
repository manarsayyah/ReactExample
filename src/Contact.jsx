import React from 'react';

export default function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="contact-content">
        <span className="section-tag light">Let's Connect</span>
        <h2>Get In Touch</h2>
        <p>Feel free to reach out for opportunities or collaborations.</p>
        <div className="contact-links">
          <a href="mailto:manaarsayyah319@gmail.com" className="contact-btn">
            Email
          </a>
          <a
            href="https://www.linkedin.com/in/manar-sayyah"
            target="_blank"
            rel="noreferrer"
            className="contact-btn"
          >
            LinkedIn
          </a>
          <a
            href="https://github.com/manarsayyah"
            target="_blank"
            rel="noreferrer"
            className="contact-btn"
          >
            GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
