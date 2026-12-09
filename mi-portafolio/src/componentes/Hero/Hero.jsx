import "./Hero.css";
import hero__image from "../../assets/AvatarPortafolio.png";

function Hero() {
  return (
    <section className="hero container">
      <div className="hero__content">
        <p className="hero__status">
          Disponible para proyectos · Bogotá, Colombia
        </p>

        <h1 className="hero__title">
          Hola, soy <span>Mauricio Gualteros</span>
        </h1>

        <div className="hero__skills">
          <span>React</span>
          <span>JavaScript</span>
          <span>CSS</span>
        </div>

        <a
          className="hero__contact"
          href="https://wa.me/573337060492"
          target="_blank"
          rel="noopener noreferrer"
        >
          Contáctame ↗
        </a>

        <p className="hero__description">
          Soy desarrollador Front-End apasionado por crear experiencias
          digitales modernas, funcionales y accesibles.
        </p>

        <a className="hero__projects" href="#">
          Ver mis proyectos →
        </a>
      </div>

      <div className="hero__image">
        <img src={hero__image} alt="Retrato ilustrado de Alex Morgan" />
      </div>
    </section>
  );
}

export default Hero;
