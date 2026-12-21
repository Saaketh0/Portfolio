import { Fragment } from "react";
import Card from "../Card";
import projects from "../data/projects";

export function ProjectsList({ selectedTopic = "All" }) {
  return (
    <div className="cards-matrix">
      {projects.filter((project) => selectedTopic === "All" || project.topics.includes(selectedTopic)).map((project) => (
        <Fragment key={project.title}>
          <Card title={project.title} description={project.description} />
          {project.images?.map((image) => (
            <figure className="card image-card" key={image.src}>
              <img src={`${process.env.PUBLIC_URL}${image.src}`} alt={image.label} width={image.width} height={image.height} className="card-image" loading="lazy" />
              <figcaption>{image.label}</figcaption>
            </figure>
          ))}
        </Fragment>
      ))}
    </div>
  );
}

export default function ProjectsSection() {
  return <section className="sections1" id="Projects"><h1 className="Header">Projects</h1><ProjectsList /></section>;
}
