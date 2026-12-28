import { Link } from "react-router-dom";
import {
  FaInstagram,
  FaWhatsapp,
  FaLocationDot
} from "react-icons/fa6";
import "./Footer.css";

const Footer = () => {
  const telefonoEntrenador = "+5493412812611";
  const anioActual = new Date().getFullYear();
  return (
    <footer className="piePagina">
      <div className="contenedorPiePagina">
        <div className="presentacionPiePagina">
          <div className="marcaPiePagina">
            <Link to="/">
              <img src="./imagenes/logo.png" alt="Logo Calistenia" />
            </Link>
            <p>
              Superá tus límites, desarrollá tu fuerza
              y descubrí todo lo que podés lograr con
              tu propio cuerpo.
            </p>
          </div>
          <div className="contenidoPiePagina">
            <div className="columnaPiePagina">
              <h4>NAVEGACIÓN</h4>
              <Link to="/">Inicio</Link>
              <Link to="/Preguntas_Frecuentes">Preguntas frecuentes</Link>
              <Link to="/Contacto">Contacto</Link>
            </div>

            <div className="columnaPiePagina">
              <h4>CALISTENIA</h4>
              <a href="/#beneficios">Beneficios</a>
              <a href="/#entrenamiento">Entrenamiento</a>
              <a href="/#comenzar">Cómo empezar</a>
            </div>

            <div className="columnaPiePagina columnaRedes">
              <h4>SEGUINOS</h4>
              <p>
                Encontranos en nuestras redes sociales
                y compartí tu pasión por la calistenia.
              </p>
              <div className="redesSociales">
                <a href="https://www.instagram.com/fedevetti_" 
                target="_blank" rel="noreferrer" aria-label="Instagram">
                  <FaInstagram />
                </a>

                <a href={`https://wa.me/${telefonoEntrenador}`} 
                target="_blank" rel="noreferrer" aria-label="Whatsapp">
                  <FaWhatsapp />
                </a>

                <a href="https://maps.app.goo.gl/bqqMvXgXkgKM4ZAT7" 
                target="_blank" rel="noreferrer" aria-label="Facebook">
                  <FaLocationDot />
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className="inferiorPiePagina">
          <p>
            © {anioActual} CALISTENIA. TODOS LOS DERECHOS RESERVADOS.
          </p>
          <span>ENTRENÁ. SUPERÁ. EVOLUCIONÁ.</span>
        </div>
      </div>
    </footer>
  )
}

export default Footer