import { Link } from "react-router-dom";
import { HashLink } from "react-router-hash-link";
import projects from "../../data/projects";
import Silk from "../Silk";
import Home2 from "./Home2";
import Contact from "./Contact";

function Home() {
  return (
    <>
      <section className="hero">
        <Silk />
        <div className="wrap hero-inner">
          <h1>
            Sid El Mrabet
            <br />
            Malek Aya
          </h1>
          <div className="hero-foot">
            <p>
              Freelance full-stack developer and AI engineer. I build web
              platforms, distributed systems and machine learning applications.
            </p>
            <div className="actions">
              <Link to="/project" className="btn">
                See my projects
              </Link>
              <HashLink smooth to="/#contact" className="link">
                Contact me
              </HashLink>
            </div>
          </div>
        </div>
      </section>

      <section className="wrap section">
        <h2>Selected work</h2>
        <div className="picks">
          {projects.map((project) => (
            <article className="pick" key={project.title}>
              <img src={project.image} alt={project.alt} loading="lazy" />
              <h3>{project.title}</h3>
              <p>{project.summary}</p>
            </article>
          ))}
        </div>
        <Link to="/project" className="link">
          All project details
        </Link>
      </section>

      <Home2 />
      <Contact />
    </>
  );
}

export default Home;
