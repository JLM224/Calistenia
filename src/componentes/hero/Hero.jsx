import "./Hero.css";

const Hero = () => {
  return (
    <section className="hero">
      <div className="fondoHero"></div>
      <div className="contenidoHero">
        <span className="etiquetaHero" data-aos="fade-down">
          ENTRENAMIENTO · FUERZA · DISCIPLINA
        </span>
        <h1 data-aos="fade-up" data-aos-delay="150">
          TU CUERPO.
          <span>TU FUERZA.</span>
          TUS LÍMITES.
        </h1>
        <p data-aos="fade-up" data-aos-delay="300">
          Descubrí el poder de entrenar con tu propio peso
          y llevá tu fuerza a un nuevo nivel.
        </p>
        <div className="botonesHero" data-aos="fade-up" data-aos-delay="450">
          <a href="#beneficios" className="botonHeroPrincipal">
            COMENZAR AHORA
          </a>
          <a href="#que-es-calistenia" className="botonHeroSecundario">
            DESCUBRIR MÁS
          </a>
        </div>
      </div>
      <div className="indicadorHero" data-aos="fade-up" data-aos-delay="600">
        <span></span>
        DESLIZÁ PARA DESCUBRIR
      </div>
    </section>
  )
}

export default Hero