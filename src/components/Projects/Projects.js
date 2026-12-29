import projects from "../../data/projects";
import PageHeader from "../PageHeader";
import ProjectCard from "./ProjectCards";

function Projects() {
  return (
    <>
      <PageHeader title="Projects">
        <p className="lead">
          Four platforms, from medical AI to microservices. The source code is
          public for each one.
        </p>
      </PageHeader>
      <div className="wrap">
        {projects.map((project) => (
          <ProjectCard key={project.title} {...project} />
        ))}
      </div>
    </>
  );
}

export default Projects;
