import { projects } from "@/app/data/projectsData";

export default function ProjectsSection() {
  return (
    <section id="projects" className="section section-divider">
      <h2 className="section-title">Projects</h2>

      <div className="section-grid">
        {projects.map((project, idx) => (
          <div key={idx} className="card card-hover card-dark">
            <h3 className="card-title">{project.title}</h3>
            <p className="card-text">{project.description}</p>
            <a href={project.link} className="card-link">
              View Project →
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
