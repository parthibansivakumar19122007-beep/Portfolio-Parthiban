const projects = [
  {
    title: "AIML Attendance System",
    description:
      "A college attendance management project for organizing student attendance and faculty sessions.",
    technologies: ["Python", "Flask", "MySQL"],
    link: "https://github.com/parthibansivakumar19122007-beep/aiml-attendence-1",
  },
  {
    title: "Hostel Outpass Management System",
    description:
      "A smart digital hostel outpass management system that automates student outpass requests, multi-level approval workflows, parent notifications, and security gate verification.",
    technologies: ["Python", "Flask", "MySQL", "REST API"],
    link: "https://github.com/parthibansivakumar19122007-beep/Hostel_Outpass",
  },
];

function Projects() {
  return (
    <section id="projects" className="section section-container">
      <p className="section-label">03 — MY WORK</p>

      <h2 className="section-title">
        Featured <span className="gradient-text">Projects</span>
      </h2>

      <div className="projects-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.title}>
            <h3>{project.title}</h3>

            <p>{project.description}</p>

            <div className="skill-tags">
              {project.technologies.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>

            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="project-link"
            >
              View Project ↗
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Projects;