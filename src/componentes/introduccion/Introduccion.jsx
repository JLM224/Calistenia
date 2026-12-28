import "./Introduccion.css";

const Introduccion = () => {
  return (
    <section className="introduccion" id="que-es-calistenia">
      <div className="contenidoIntroduccion">

        <div className="imagenIntroduccion" data-aos="fade-right">
          <img
            src="/imagenes/intro.png"
            alt="Atleta practicando calistenia"
          />
        </div>

        <div className="textoIntroduccion" data-aos="fade-left">
          <span className="etiquetaIntroduccion">
            DESCUBRÍ LA CALISTENIA
          </span>

          <h2>
            TU CUERPO ES TU
            <span> MEJOR HERRAMIENTA.</span>
          </h2>

          <p>
            La calistenia es una disciplina de entrenamiento
            físico que utiliza el propio peso corporal para
            desarrollar fuerza, resistencia, flexibilidad
            y control del cuerpo.
          </p>

          <p>
            A través de ejercicios como flexiones, dominadas
            y sentadillas, podés mejorar tu condición física
            sin necesidad de máquinas ni equipamiento costoso.
          </p>

          <a href="#beneficios" className="botonIntroduccion">
            CONOCÉ SUS BENEFICIOS
          </a>
        </div>

      </div>
    </section>
  );
};

export default Introduccion