import { Link } from "react-router-dom";

function Home2() {
  return (
    <section className="wrap section split" id="about">
      <h2>Software engineering meets applied AI</h2>
      <div className="prose">
        <p>
          I am a computer science engineer, graduated from ESI-SBA in Sidi Bel
          Abbès, Algeria. I specialize in full-stack development and artificial
          intelligence.
        </p>
        <p>
          I now work as a freelancer, mostly with Django, Spring Boot, Next.js and React, with Kafka
          between services and PyTorch for the models.
        </p>
        <div className="actions">
          <Link to="/about" className="link">
            Experience and skills
          </Link>
          <Link to="/resume" className="link">
            Read my resume
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Home2;
