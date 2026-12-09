import { useEffect, useState } from "react";

import "../../styles/navbar/mobileNavbar.css";

function MobileNavbar({ logos = [], api }) {

  const [showNavbar, setShowNavbar] = useState(false);

  const [menuOpen, setMenuOpen] = useState(false);

  const cleanText = (text) =>
    text ? text.replace(/\n/g, "").replace(/\t/g, "").trim() : "";

  const cleanPath = (path) =>
    path ? `${api}${cleanText(path)}` : "";

  useEffect(() => {

    const handleScroll = () => {

      const historia =
        document.getElementById("historia");

      if (!historia) return;

      // MOSTRAR NAVBAR DESPUES DEL HERO

      setShowNavbar(
        window.scrollY >
        historia.offsetTop - 150
      );
    };

    window.addEventListener("scroll", handleScroll);

    return () =>
      window.removeEventListener("scroll", handleScroll);

  }, []);

  const logoLinks = [
    "hero",
    "https://www.instagram.com/restdonpepe/",
    "https://elguche.com/"
  ];

  const scrollToSection = (id) => {

    const section =
      document.getElementById(id);

    if (section) {

      section.scrollIntoView({
        behavior: "smooth"
      });

      // CERRAR MENU

      setMenuOpen(false);
    }
  };

  return (

    <header
      className={`mobile-navbar ${
        showNavbar ? "show" : ""
      }`}
    >

      {/* IZQUIERDA */}

      <div className="mobile-navbar-left">

        {/* BOTON HAMBURGUESA */}

        <button
          className="hamburger-button"
          onClick={() =>
            setMenuOpen(!menuOpen)
          }
        >

          ☰

        </button>

        {/* LOGO */}

        {logos[0] && (

          <button
            className="mobile-main-logo"
            onClick={() =>
              scrollToSection("home")
            }
          >

            <img
              src={cleanPath(logos[0])}
              alt="Logo principal"
            />

          </button>

        )}

      </div>

      {/* DERECHA */}

      <div className="mobile-icons">

        {logos.slice(1).map((logo, index) => (

          <a
            key={index}
            href={logoLinks[index + 1]}
            target="_blank"
            rel="noopener noreferrer"
          >

            <img
              src={cleanPath(logo)}
              alt={`logo-${index}`}
            />

          </a>

        ))}

      </div>

      {/* MENU */}

      <div
        className={`mobile-menu ${
          menuOpen ? "open" : ""
        }`}
      >

        {/* HERO */}

        <button
          onClick={() =>
            scrollToSection("home")
          }
        >

          INICIO

        </button>

        {/* HISTORIA */}

        <button
          onClick={() =>
            scrollToSection("historia")
          }
        >

          HISTORIA

        </button>

        {/* INGREDIENTES */}

        <button
          onClick={() =>
            scrollToSection("ingredientes")
          }
        >

          INGREDIENTES

        </button>

        {/* PREPARACION */}

        <button
          onClick={() =>
            scrollToSection("preparacion")
          }
        >

          PREPARACIÓN

        </button>

        {/* CONTACTO */}

        <button
          onClick={() =>
            scrollToSection("contacto")
          }
        >

          CONTACTO

        </button>

      </div>

    </header>
  );
}

export default MobileNavbar;