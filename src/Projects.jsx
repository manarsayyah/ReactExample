import React from 'react';

const projects = [
  {
    icon: '🛡️',
    title: 'DNS Tunneling Detection using Machine Learning',
    description:
      'Cybersecurity project detecting DNS tunneling attacks using Machine Learning. Built with Python, Decision Tree, Neural Network, Scikit-learn, Pandas, and NumPy. Evaluated using accuracy, precision, recall, and F1-score. The Decision Tree model was selected as the best performer due to its accuracy and interpretability.',
    tags: ['Python', 'Scikit-learn', 'Decision Tree', 'Neural Network'],
  },
  {
    icon: '📚',
    title: 'Moodle Clone - Learning Management System (LMS)',
    description:
      'A web-based system inspired by Moodle to manage students, teachers, courses, quizzes, and roles. Features include student/teacher management, quizzes, exams, roles, and enrollment. Built using the Scrum Agile framework.',
    tags: ['Web App', 'Scrum', 'LMS'],
  },
];

export default function Projects() {
  return (
    <section className="projects" id="projects">
      <span className="section-tag">My Work</span>
      <h2>Projects</h2>
      <div className="projects-grid">
        {projects.map((project) => (
          <div className="project-card" key={project.title}>
            <div className="project-icon">{project.icon}</div>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <div className="tags">
              {project.tags.map((tag) => (
                <span className="tag" key={tag}>
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
