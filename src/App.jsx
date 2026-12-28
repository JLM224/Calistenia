import DesplazamientoArriba from "./funcionesAuxiliares/DesplazamientoArriba";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Preguntas_Frecuentes from "./paginas/Preguntas_Frecuentes";
import Pagina_Principal from "./paginas/Pagina_Principal";
import NavbarC from "./componentes/navbar/NavbarC";
import Footer from "./componentes/footer/Footer";
import Contacto from "./paginas/Contacto";
import { useEffect } from "react";
import Aos from "aos";

const App = () => {
  useEffect(() => {
    Aos.init({
      duration: 800,
      once: true
    });
  }, []);

  return (
    <div className="contenedor">
      <Router>
        <DesplazamientoArriba/>
        <NavbarC/>
        <div className="contenido">
          <Routes>
            <Route path="/" element={<Pagina_Principal/>}/>
            <Route path="/Preguntas_Frecuentes" element={<Preguntas_Frecuentes/>}/>
            <Route path="/Contacto" element={<Contacto/>}/>
          </Routes>
        </div>
        <Footer/>
      </Router>
    </div>
  )
}

export default App