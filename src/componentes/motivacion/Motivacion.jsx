import { Link } from "react-router-dom";
import "./Motivacion.css"

const Motivacion = () => {
  return (
    <section className="seccionMotivacion">
      <div className="fondoMotivacion"></div>

      <div className="contenidoMotivacion">
        <span data-aos="fade-down">
          TU CAMBIO COMIENZA HOY
        </span>

        <h2 data-aos="fade-up" data-aos-delay="150">
          NO EXISTEN
          <span> LÍMITES.</span>
          SOLO OPORTUNIDADES
          PARA SUPERARTE.
        </h2>

        <p data-aos="fade-up" data-aos-delay="300">
          Cada entrenamiento es una oportunidad para ser
          más fuerte que ayer. No esperes el momento perfecto,
          empezá a construirlo.
        </p>

        <Link
        to="Contacto"
        className="botonMotivacion"
        data-aos="fade-up"
        data-aos-delay="450">
            Comenzá hoy
            <span>→</span>
        </Link>
      </div>
    </section>
  )
}

export default Motivacion