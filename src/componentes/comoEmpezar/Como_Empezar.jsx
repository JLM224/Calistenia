import {
  FaUserCheck,
  FaGraduationCap,
  FaCalendarDays,
  FaChartLine
} from "react-icons/fa6";
import "./Como_Empezar.css";

const Como_Empezar = () => {
  const pasos = [
    {
      numero: "01",
      icono: <FaUserCheck />,
      titulo: "CONOCÉ TU NIVEL",
      descripcion:
        "Identificá tu condición física y comenzá con ejercicios adaptados a tus capacidades."
    },
    {
      numero: "02",
      icono: <FaGraduationCap />,
      titulo: "APRENDÉ LA TÉCNICA",
      descripcion:
        "Priorizá los movimientos correctos y aprendé a realizar cada ejercicio de manera segura."
    },
    {
      numero: "03",
      icono: <FaCalendarDays />,
      titulo: "CREÁ UNA RUTINA",
      descripcion:
        "Organizá tus entrenamientos, respetá los descansos y mantené una frecuencia constante."
    },
    {
      numero: "04",
      icono: <FaChartLine />,
      titulo: "PROGRESÁ CON PACIENCIA",
      descripcion:
        "Aumentá gradualmente la dificultad y reconocé cada pequeño avance en tu entrenamiento."
    }
  ];

  return (
    <section className="seccionComoEmpezar" id="comenzar">
      <div className="contenedorComoEmpezar">

        <div className="encabezadoComoEmpezar" data-aos="fade-up">
          <span>TU PRIMER PASO</span>

          <h2>
            EMPEZÁ DESDE CERO.
            <span> AVANZÁ A TU RITMO.</span>
          </h2>

          <p>
            No necesitás experiencia para comenzar.
            Seguí estos pasos y construí tu camino en la calistenia.
          </p>
        </div>

        <div className="pasosComoEmpezar">
          {pasos.map((paso, index) => (
            <article
              className="tarjetaPaso"
              key={paso.numero}
              data-aos="fade-up"
              data-aos-delay={index * 100}
            >
              <div className="numeroPaso">
                {paso.numero}
              </div>

              <div className="iconoPaso">
                {paso.icono}
              </div>

              <h3>{paso.titulo}</h3>

              <p>{paso.descripcion}</p>

              <span className="lineaPaso"></span>
            </article>
          ))}
        </div>

        <div className="mensajeComoEmpezar" data-aos="fade-up">
          <p>
            CADA REPETICIÓN CUENTA. CADA DÍA ES UNA OPORTUNIDAD
            PARA SUPERARTE.
          </p>
        </div>

      </div>
    </section>
  )
}

export default Como_Empezar