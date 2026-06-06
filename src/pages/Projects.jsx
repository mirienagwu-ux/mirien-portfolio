// Projects.jsx — renders the project cards by mapping over the projects data.
import projects from "../data/projects.js";

function Projects() {
  return (
    <section className="section">
      <div className="container">
        <p className="eyebrow">Selected Work</p>
        <h2 className="section-title">Projects</h2>
        <p className="lead" style={{ marginBottom: 48 }}>
          A few projects that show how I think and build.
        </p>

        <div className="grid grid-3">
          {projects.map((project) => (
            <article className="card" key={project.id}>
              <img
                className="card__media"
                src={project.image}
                alt={`${project.title} preview`}
              />
              <div className="card__body">
                <p className="card__meta">{project.meta}</p>
                <h3 className="card__title">{project.title}</h3>
                <p className="card__text">{project.description}</p>
                <p
                  className="card__text"
                  style={{ marginTop: 14, fontWeight: 600, color: "var(--ink)" }}
                >
                  {project.date}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
