import { CambiarTituloPagina } from "../funcionesAuxiliares/CambiarTituloPagina"
import {
  FaWhatsapp,
  FaInstagram,
  FaLocationDot
} from "react-icons/fa6";
import "../estilos/Contacto.css";
import { useEffect } from "react"

const Contacto = () => {
  useEffect(() => {
        CambiarTituloPagina("Contacto");
    }, [])
  const telefonoEntrenador = "+5493412812611";

  const manejarEnvio = (e) => {
    e.preventDefault();

    const formulario = e.target;

    const nombre = formulario.nombre.value;
    const edad = formulario.edad.value;
    const nivel = formulario.nivel.value;
    const mensaje = formulario.mensaje.value;

    const texto = `
¡Hola! Quiero recibir información sobre entrenamiento de calistenia.

Me llamo ${nombre},
tengo ${edad} años y
soy ${nivel}
quiero saber
${mensaje}
    `;

    const url = `https://wa.me/${telefonoEntrenador}?text=${encodeURIComponent(texto)}`;

    window.open(url, "_blank");
  };

  return (
    <section className="seccionContacto">

      <div className="encabezadoContacto" data-aos="fade-up">
        <span>ESTAMOS PARA AYUDARTE</span>

        <h1>
          PONETE EN
          <span> CONTACTO.</span>
        </h1>

        <p>
          Contanos un poco sobre vos y tu experiencia
          con la calistenia. Estamos para ayudarte
          a comenzar tu camino.
        </p>
      </div>

      <div className="contenedorContacto">

        <div className="informacionContacto" data-aos="fade-right">

          <h2>HABLEMOS.</h2>

          <p>
            Queremos conocer tus objetivos, tu experiencia
            y ayudarte a encontrar el entrenamiento
            adecuado para vos.
          </p>

          <div className="enlacesContacto">

            <a
              href={`https://wa.me/${telefonoEntrenador}`}
              target="_blank"
              rel="noopener noreferrer"
              className="datoContacto enlaceContacto"
            >
              <div className="iconoContacto">
                <FaWhatsapp />
              </div>

              <div>
                <h3>WHATSAPP</h3>
                <p>+5493412812611</p>
              </div>
            </a>

            <a
              href="https://www.instagram.com/fedevetti_/"
              target="_blank"
              rel="noopener noreferrer"
              className="datoContacto enlaceContacto"
            >
              <div className="iconoContacto">
                <FaInstagram />
              </div>

              <div>
                <h3>INSTAGRAM</h3>
                <p>@fedevetti_</p>
              </div>
            </a>

            <a
              href="https://maps.app.goo.gl/bqqMvXgXkgKM4ZAT7"
              target="_blank"
              rel="noopener noreferrer"
              className="datoContacto enlaceContacto"
            >
              <div className="iconoContacto">
                <FaLocationDot />
              </div>

              <div>
                <h3>UBICACIÓN</h3>
                <p>Av. San Martín 1560-Granadero Baigorria</p>
              </div>
            </a>

          </div>

        </div>

        <form
          className="formularioContacto"
          onSubmit={manejarEnvio}
          data-aos="fade-left"
        >

          <h2>CONTANOS SOBRE VOS</h2>

          <div className="grupoFormulario">
            <label htmlFor="nombre">NOMBRE</label>

            <input
              type="text"
              id="nombre"
              name="nombre"
              placeholder="Ingresá tu nombre"
              required
            />
          </div>

          <div className="grupoFormulario">
            <label htmlFor="edad">EDAD</label>

            <input
              type="number"
              id="edad"
              name="edad"
              placeholder="Ingresá tu edad"
              min="1"
              max="120"
              required
            />
          </div>

          <div className="grupoFormulario">
            <label htmlFor="nivel">
              ¿CUÁL ES TU NIVEL DE CALISTENIA?
            </label>

            <select
              id="nivel"
              name="nivel"
              defaultValue=""
              required
            >
              <option value="" disabled>
                Seleccioná tu nivel
              </option>

              <option value="Principiante">
                Principiante
              </option>

              <option value="Intermedio">
                Intermedio
              </option>

              <option value="Avanzado">
                Avanzado
              </option>
            </select>
          </div>

          <div className="grupoFormulario">
            <label htmlFor="mensaje">
              CONTANOS QUÉ ESTÁS BUSCANDO
            </label>

            <textarea
              id="mensaje"
              name="mensaje"
              placeholder="Escribí tu consulta o tus objetivos..."
              rows="5"
              required
            ></textarea>
          </div>

          <button type="submit" className="botonContacto">
            ENVIAR A WHATSAPP
            <span>→</span>
          </button>

        </form>

      </div>
    </section>
  );
};

export default Contacto