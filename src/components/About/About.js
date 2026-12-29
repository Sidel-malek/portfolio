import { FaJava } from "react-icons/fa";
import {
  SiAngular, SiApachehadoop, SiApachekafka, SiApachemaven, SiApachespark,
  SiDjango, SiDocker, SiFigma, SiGit, SiIntellijidea, SiJavascript, SiKeras,
  SiLaravel, SiMongodb, SiMysql, SiNeo4J, SiNestjs, SiNextdotjs, SiNodedotjs,
  SiOracle, SiPostgresql, SiPostman, SiPowerbi, SiPython, SiPytorch, SiR,
  SiReact, SiRedis, SiScikitlearn, SiSpringboot, SiTensorflow, SiTrello,
  SiTypescript, SiVisualstudiocode,
} from "react-icons/si";
import PageHeader from "../PageHeader";
import Contact from "../Home/Contact";

const experience = [
  {
    when: "Now",
    title: "Freelance full-stack developer",
    text: "Available for web platform and AI projects, from the data model to the interface.",
  },
  {
    when: "Mar to Oct 2025",
    title: "Graduation internship, ESI-SBA incubator",
    text: "Built NeurevIA in a startup setting: deep learning models for early detection of neurodegenerative diseases, a Next.js and Django application, and SHAP and LIME explanations.",
  },
  {
    when: "Sep to Oct 2023",
    title: "Academic internship, Hasnaoui Group",
    text: "Contributed to software modules and technical workflows in a professional environment.",
  },
  {
    when: "2020 to 2025",
    title: "State engineering degree and Master's in Computer Science",
    text: "École Supérieure en Informatique, ESI-SBA, Sidi Bel Abbès, Algeria.",
  },
];

const skills = [
  ["Languages", [[SiPython, "Python"], [FaJava, "Java"], [SiTypescript, "TypeScript"], [SiJavascript, "JavaScript"], [SiR, "R"]]],
  ["Backend", [[SiSpringboot, "Spring Boot"], [SiDjango, "Django"], [SiNestjs, "NestJS"], [SiNodedotjs, "Node.js"], [SiLaravel, "Laravel"]]],
  ["Frontend", [[SiReact, "React"], [SiNextdotjs, "Next.js"], [SiAngular, "Angular"]]],
  ["AI and machine learning", [[SiPytorch, "PyTorch"], [SiTensorflow, "TensorFlow"], [SiKeras, "Keras"], [SiScikitlearn, "Scikit-learn"]]],
  ["Data and messaging", [[SiApachekafka, "Kafka"], [SiApachespark, "Spark"], [SiApachehadoop, "Hadoop"], [SiPowerbi, "Power BI"]]],
  ["Databases", [[SiPostgresql, "PostgreSQL"], [SiMongodb, "MongoDB"], [SiMysql, "MySQL"], [SiRedis, "Redis"], [SiNeo4J, "Neo4j"], [SiOracle, "Oracle"]]],
  ["Tools", [[SiDocker, "Docker"], [SiGit, "Git"], [SiApachemaven, "Maven"], [SiPostman, "Postman"], [SiFigma, "Figma"], [SiVisualstudiocode, "VS Code"], [SiIntellijidea, "IntelliJ IDEA"], [SiTrello, "Trello"]]],
];

function About() {
  return (
    <>
      <PageHeader title="About me">
        <p className="lead">
          I am a freelance computer science engineer based in Sidi Bel Abbès, Algeria. I
          approach a system through clear contracts, isolated responsibilities
          and measurable outcomes, from the data pipeline to the interface.
        </p>
        <p className="lead">
          I speak Arabic natively, French fluently and English professionally.
        </p>
      </PageHeader>

      <section className="wrap section">
        <h2>Experience and education</h2>
        <div className="rows">
          {experience.map(({ when, title, text }) => (
            <div className="row-item" key={title}>
              <p className="row-label">{when}</p>
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </div>
          ))}
        </div>

        <h2 style={{ marginTop: "clamp(64px, 9vw, 112px)" }}>Skills</h2>
        <dl className="rows">
          {skills.map(([group, items]) => (
            <div className="row-item" key={group}>
              <dt className="row-label">{group}</dt>
              <dd>
                <ul className="skills">
                  {items.map(([Icon, name]) => (
                    <li key={name}>
                      <Icon size={22} aria-hidden="true" />
                      {name}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <Contact />
    </>
  );
}

export default About;
