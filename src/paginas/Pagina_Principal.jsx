import Hero from "../componentes/hero/Hero";
import Introduccion from "../componentes/introduccion/Introduccion";
import Beneficios from "../componentes/beneficios/Beneficios";
import Ejercicios from "../componentes/ejercicios/Ejercicios";
import Como_Empezar from "../componentes/comoEmpezar/Como_Empezar";
import Motivacion from "../componentes/motivacion/Motivacion";
import { CambiarTituloPagina } from "../funcionesAuxiliares/CambiarTituloPagina"
import { useEffect } from "react"

const Pagina_Principal = () => {
  useEffect(() => {
        CambiarTituloPagina("Pagina Principal");
    }, [])
  return (
    <div>
      <Hero/>
      <Introduccion/>
      <Beneficios/>
      <Ejercicios/>
      <Como_Empezar/>
      <Motivacion/>
    </div>
  )
}

export default Pagina_Principal