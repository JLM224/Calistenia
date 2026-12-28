import "./Ejercicios.css";

const Ejercicios = () => {
  const ejercicios = [
    {
      nombre: "FLEXIONES",
      descripcion:
        "Fortalecé el pecho, los hombros y los tríceps mediante el control de tu propio peso.",
      imagen: "/imagenes/flexiones.png",
      nivel: "PRINCIPIANTE"
    },
    {
      nombre: "DOMINADAS",
      descripcion:
        "Desarrollá fuerza en la espalda y los brazos mientras mejorás tu capacidad de tracción.",
      imagen: "/imagenes/dominadas.png",
      nivel: "INTERMEDIO"
    },
    {
      nombre: "FONDOS",
      descripcion:
        "Trabajá principalmente los tríceps, el pecho y los hombros con movimientos controlados.",
      imagen: "/imagenes/fondos.png",
      nivel: "INTERMEDIO"
    },
    {
      nombre: "SENTADILLAS",
      descripcion:
        "Fortalecé las piernas y los glúteos utilizando el peso de tu propio cuerpo.",
      imagen: "/imagenes/sentadillas.png",
      nivel: "PRINCIPIANTE"
    }
  ];

  return (
    <section className="seccionEjercicios" id="entrenamiento">
      <div className="contenedorEjercicios">

        <div className="encabezadoEjercicios" data-aos="fade-up">
          <span>EJERCICIOS ESENCIALES</span>

          <h2>
            CONSTRUÍ TU FUERZA.
            <span> UN EJERCICIO A LA VEZ.</span>
          </h2>

          <p>
            Conocé los movimientos fundamentales de la
            calistenia y empezá a desarrollar tu fuerza
            desde lo más básico.
          </p>
        </div>

        <div className="tarjetasEjercicios">
          {ejercicios.map((ejercicio, index) => (
            <article
              className="tarjetaEjercicio"
              key={ejercicio.nombre}
              data-aos="fade-up"
              data-aos-delay={index * 100}
            >
              <div className="imagenEjercicio">
                <img
                  src={ejercicio.imagen}
                  alt={`Ejercicio de ${ejercicio.nombre.toLowerCase()}`}
                  loading="lazy"
                />

                <span className="nivelEjercicio">
                  {ejercicio.nivel}
                </span>
              </div>

              <div className="contenidoEjercicio">
                <h3>{ejercicio.nombre}</h3>

                <p>{ejercicio.descripcion}</p>

                <span className="lineaEjercicio"></span>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Ejercicios