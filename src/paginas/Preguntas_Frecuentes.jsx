import { useState } from "react";
import { Link } from "react-router-dom";
import { FaPlus, FaMinus } from "react-icons/fa6";
import "../estilos/Preguntas_Frecuentes.css";
import { cambiarTituloPagina } from "../funcionesAuxiliares/cambiarTituloPagina"
import { useEffect } from "react"

const Preguntas_Frecuentes = () => {
  useEffect(() => {
        cambiarTituloPagina("Preguntas Frecuentes");
    }, [])
  const [preguntasAbiertas, setPreguntasAbiertas] = useState([]);

  const preguntas = [
    {
      pregunta: "¿Qué es la calistenia?",
      respuesta:
        "La calistenia es una disciplina de entrenamiento físico que utiliza el peso del propio cuerpo para desarrollar fuerza, resistencia, flexibilidad y control corporal. Incluye ejercicios como flexiones, dominadas, fondos y sentadillas."
    },
    {
      pregunta: "¿Necesito experiencia para comenzar?",
      respuesta:
        "No necesitás experiencia previa. Podés comenzar desde cero con ejercicios adaptados a tu condición física y aumentar progresivamente la dificultad a medida que desarrollás fuerza y técnica."
    },
    {
      pregunta: "¿Puedo entrenar sin equipamiento?",
      respuesta:
        "Sí. Muchos ejercicios de calistenia se realizan utilizando únicamente el peso corporal. Sin embargo, elementos como barras y paralelas permiten incorporar una mayor variedad de movimientos."
    },
    {
      pregunta: "¿Cuántos días por semana debo entrenar?",
      respuesta:
        "La frecuencia depende de tu nivel, tus objetivos y tu capacidad de recuperación. Para comenzar, podés organizar entre dos y tres sesiones semanales, dejando tiempo suficiente para descansar."
    },
    {
      pregunta: "¿Cuánto tiempo tarda en verse el progreso?",
      respuesta:
        "Los resultados varían según cada persona, su constancia, alimentación, descanso y experiencia previa. Lo importante es entrenar de manera progresiva y mantener hábitos saludables."
    },
    {
      pregunta: "¿La calistenia ayuda a ganar masa muscular?",
      respuesta:
        "Sí. La calistenia puede favorecer el desarrollo muscular mediante ejercicios que aumentan progresivamente su dificultad y estimulan diferentes grupos musculares."
    },
    {
      pregunta: "¿Puedo practicar calistenia en casa?",
      respuesta:
        "Sí. Podés realizar muchos ejercicios en casa, como flexiones, sentadillas, abdominales y variantes de planchas. Lo importante es contar con un espacio adecuado y entrenar con buena técnica."
    },
    {
      pregunta: "¿Cómo puedo comenzar a entrenar con un profesor?",
      respuesta:
        "Podés dirigirte a nuestra página de contacto y completar el formulario con tu nombre, edad, nivel de calistenia y objetivos. El entrenador podrá recibir tu consulta por WhatsApp."
    }
  ];

  const alternarPregunta = (index) => {
    setPreguntasAbiertas((anteriores) =>
      anteriores.includes(index)
        ? anteriores.filter((item) => item !== index)
        : [...anteriores, index]
    );
  };

  return (
    <section className="seccionPreguntas">

      <div className="encabezadoPreguntas" data-aos="fade-up">
        <span>RESOLVÉ TUS DUDAS</span>

        <h1>
          PREGUNTAS
          <span> FRECUENTES.</span>
        </h1>

        <p>
          Encontrá respuestas a las dudas más comunes sobre
          la calistenia y descubrí todo lo que necesitás
          saber para comenzar a entrenar.
        </p>
      </div>

      <div className="contenedorPreguntas">

        <div className="listaPreguntas">
          {preguntas.map((item, index) => {
            const abierta = preguntasAbiertas.includes(index);

            return (
              <article
                className={`tarjetaPregunta ${abierta ? "activa" : ""}`}
                key={index}
                data-aos="fade-up"
              >
                <button
                  type="button"
                  className="botonPregunta"
                  onClick={() => alternarPregunta(index)}
                  aria-expanded={abierta}
                  aria-controls={`respuesta-${index}`}
                >
                  <span>{item.pregunta}</span>

                  <div className="iconoPregunta">
                    {abierta ? <FaMinus /> : <FaPlus />}
                  </div>
                </button>

                <div
                  className={`respuestaPregunta ${abierta ? "visible" : ""}`}
                  id={`respuesta-${index}`}
                  hidden={!abierta}
                >
                  <p>{item.respuesta}</p>
                </div>
              </article>
            );
          })}
        </div>

      </div>

      <div className="cierrePreguntas" data-aos="fade-up">
        <span>¿TODAVÍA TENÉS DUDAS?</span>

        <h2>
          ESTAMOS PARA
          <span> AYUDARTE.</span>
        </h2>

        <p>
          Si no encontraste la respuesta que buscabas,
          contactate con nosotros y te ayudaremos.
        </p>

        <Link to="/Contacto" className="botonPreguntas">
          CONTACTANOS
          <span>→</span>
        </Link>
      </div>

    </section>
  );
};

export default Preguntas_Frecuentes