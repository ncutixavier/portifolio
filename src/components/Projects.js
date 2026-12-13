import { useMemo, useState } from "react";
import { data } from "../services/data";
import useProjectMotion from "../hooks/useProjectMotion";
import Icon from "./Icon";

const filters = ["All work", "Web", "Mobile", "Backend"];
const filterProjects = filter => data.projects.filter(
  project => filter === "All work" || project.category === filter
);

function ProjectCard({ project, index }) {
  const [imageFailed, setImageFailed] = useState(false);
  return (
    <a
      className={`project-card project-${project.id}`}
      data-project-id={project.id}
      href={project.link}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Explore ${project.title} (opens in a new tab)`}
    >
      <div className="project-card-content" data-scroll-reveal="">
        <div className="project-image">
          <span className="project-number">{String(index + 1).padStart(2, "0")} / {project.category}</span>
          {imageFailed ? (
            <div className="image-fallback"><Icon name="code" size={44} /><span>{project.title}</span></div>
          ) : (
            <img src={project.image} alt={`${project.title} application preview`} loading="lazy" decoding="async" onError={() => setImageFailed(true)} />
          )}
          <span className="project-open"><Icon size={22} /></span>
        </div>
        <div className="project-details">
          <span className="eyebrow">{project.label}</span>
          <h3>{project.title} <Icon size={24} /></h3>
          <p>{project.description}</p>
          <div className="tags">{project.skills.map(skill => <span key={skill}>{skill}</span>)}</div>
        </div>
      </div>
    </a>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState("All work");
  const projects = useMemo(() => filterProjects(filter), [filter]);
  const { galleryRef, gridRef, overlayRef, prepare } = useProjectMotion(projects);

  const selectFilter = next => {
    if (next === filter) return;
    prepare(filterProjects(next));
    setFilter(next);
  };

  return (
    <section id="work" className="section work-section" aria-labelledby="work-title">
      <div className="container">
        <div className="section-heading">
          <div>
            <p className="eyebrow section-kicker"><span>01 /</span> SELECTED WORK</p>
            <h2 id="work-title">A few things<br />I’ve <span className="serif-word">built.</span></h2>
          </div>
          <p>Real problems. Thoughtful solutions.<br />A selection of products I’ve helped bring to life.</p>
        </div>
        <div className="work-toolbar">
          <div className="project-filters" role="group" aria-label="Filter projects">
            {filters.map(item => (
              <button
                type="button"
                key={item}
                className={filter === item ? "selected" : ""}
                aria-pressed={filter === item}
                aria-controls="project-grid"
                onClick={() => selectFilter(item)}
              >
                {item}{item === "All work" && <span>{data.projects.length}</span>}
              </button>
            ))}
          </div>
          <span className="work-count" role="status" aria-live="polite">{String(projects.length).padStart(2, "0")} PROJECTS</span>
        </div>
        <div className="project-gallery" ref={galleryRef}>
          <div id="project-grid" className="project-grid" ref={gridRef}>
            {projects.map(project => <ProjectCard project={project} index={data.projects.indexOf(project)} key={project.id} />)}
          </div>
          <div className="project-exits" ref={overlayRef} aria-hidden="true" />
        </div>
        <a className="github-link" href="https://github.com/ncutixavier" target="_blank" rel="noopener noreferrer">
          <span>There’s more behind the scenes.</span> Find me on GitHub <Icon size={18} />
        </a>
      </div>
    </section>
  );
}
