import {
  FaDumbbell,
  FaHeartPulse,
  FaPersonWalking,
  FaBullseye
} from "react-icons/fa6"
import "./Beneficios.css"

const Beneficios = () => {
  const beneficios = [
    {
      icono: <FaDumbbell />,
      titulo: "FUERZA",
      descripcion:
        "Desarrollá fuerza muscular utilizando el peso de tu propio cuerpo."
    },
    {
      icono: <FaHeartPulse />,
      titulo: "RESISTENCIA",
      descripcion:
        "Mejorá tu resistencia física y aumentá tu capacidad de entrenamiento."
    },
    {
      icono: <FaPersonWalking />,
      titulo: "FLEXIBILIDAD",
      descripcion:
        "Mejorá tu movilidad y conseguí movimientos más amplios y controlados."
    },
    {
      icono: <FaBullseye />,
      titulo: "CONTROL CORPORAL",
      descripcion:
        "Aprendé a dominar tu cuerpo y perfeccioná la técnica de cada ejercicio."
    }
  ]
  return (
    <section className="seccionBeneficios" id="beneficios">
      <div className="contenedorBeneficios">
        <div className="encabezadoBeneficios" data-aos="fade-up">
          <span>¿POR QUÉ PRACTICARLA?</span>
          <h2>
            MÁS QUE FUERZA.
            <span> UN CUERPO MÁS CAPAZ.</span>
          </h2>
          <p>
            La calistenia no solo transforma tu físico,
            también mejora tus capacidades y tu rendimiento diario.
          </p>
        </div>
        <div className="tarjetasBeneficios">
          {beneficios.map((beneficio, index) => (
            <div
              className="tarjetaBeneficio"
              key={index}
              data-aos="fade-up"
              data-aos-delay={index * 100}>
              <div className="iconoBeneficio">
                {beneficio.icono}
              </div>
              <h3>{beneficio.titulo}</h3>
              <p>{beneficio.descripcion}</p>
              <span className="lineaBeneficio"></span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Beneficios