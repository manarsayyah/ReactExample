import React from 'react';

const skills = [
  'HTML',
  'CSS',
  'JavaScript',
  'Bootstrap',
  'Git & GitHub',
  'Python',
  'Machine Learning Basics',
  'Information Systems Analysis',
  'Data Preprocessing & Feature Engineering',
  'Network Traffic Analysis',
];

export default function Skills() {
  return (
    <section className="skills" id="skills">
      <span className="section-tag">What I Know</span>
      <h2>Skills</h2>
      <div className="skills-grid">
        {skills.map((skill, index) => (
          <div
            className="skill-card"
            key={skill}
            style={{ animationDelay: `${index * 0.07}s` }}
          >
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
}
