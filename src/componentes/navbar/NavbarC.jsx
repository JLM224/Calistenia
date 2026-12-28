import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import "./NavbarC.css";

const NavbarC = () => {
  const [menuAbierto, setMenuAbierto] = useState(false);

  const cerrarMenu = () => {
    setMenuAbierto(false);
  };

  return (
    <header className="encabezado">
      <div className="barraNavegacion">
        <Link to="/" className="logo" onClick={cerrarMenu}>
          <img src="/imagenes/logo.png" alt="Logo Calistenia" />
        </Link>
        <nav
          className={`menuPrincipal ${menuAbierto ? "menuAbierto" : ""}`}>
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              isActive ? "enlaceNavegacion activo" : "enlaceNavegacion"
            }
            onClick={cerrarMenu}>
            Inicio
          </NavLink>

          <NavLink
            to="/Preguntas_Frecuentes"
            className={({ isActive }) =>
              isActive ? "enlaceNavegacion activo" : "enlaceNavegacion"
            }
            onClick={cerrarMenu}
          >
            Preguntas Frecuentes
          </NavLink>

          <NavLink
            to="/Contacto"
            className={({ isActive }) =>
              isActive ? "enlaceNavegacion activo" : "enlaceNavegacion"
            }
            onClick={cerrarMenu}
          >
            Contacto
          </NavLink>
        </nav>

        <button
          className="botonMenu"
          onClick={() => setMenuAbierto(!menuAbierto)}
          aria-label={menuAbierto ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={menuAbierto}
        >
          {menuAbierto ? <X size={28} /> : <Menu size={28} />}
        </button>

      </div>
    </header>
  );
};

export default NavbarC