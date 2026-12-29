function ProjectCard({
  title,
  kind,
  year,
  image,
  alt,
  summary,
  points,
  challenge,
  tech,
  links,
  note,
}) {
  return (
    <article className="project">
      <img className="project-image" src={image} alt={alt} />
      <div>
        <p className="project-kind">
          {kind}
          {year && `, ${year}`}
        </p>
        <h2>{title}</h2>
        <p className="project-summary">{summary}</p>
        <ul className="project-points">
          {points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
        {challenge && (
          <div className="project-challenge">
            <h3>Technical challenge</h3>
            <p>{challenge}</p>
          </div>
        )}
        <p className="project-tech">{tech.join(", ")}</p>
        <div className="actions">
          {links.map(({ label, href }) => (
            <a
              key={label}
              className="link"
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${label}: ${title}`}
            >
              {label}
            </a>
          ))}
        </div>
        {note && <p className="project-note">{note}</p>}
      </div>
    </article>
  );
}

export default ProjectCard;
