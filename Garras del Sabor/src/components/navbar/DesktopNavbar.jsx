import { useEffect, useState } from "react";

import "../../styles/navbar/navbar.css";

function Navbar({ logos = [], api }) {

  const [showNavbar, setShowNavbar] = useState(false);

  const [showHistory, setShowHistory] = useState(false);

  const [showIngredients, setShowIngredients] = useState(false);

  const [showPreparation, setShowPreparation] = useState(false);

  const [showContact, setShowContact] = useState(false);

  const cleanText = (text) =>
    text ? text.replace(/\n/g, "").replace(/\t/g, "").trim() : "";

  const cleanPath = (path) =>
    path ? `${api}${cleanText(path)}` : "";

  /* LINKS MANUALES */

  const logoLinks = [
    "https://www.instagram.com/restdonpepe/",
    "https://elguche.com"
  ];

  useEffect(() => {

    const handleScroll = () => {

      const hero =
        document.getElementById("home");

      const historia =
        document.getElementById("historia");

      const ingredients =
        document.getElementById("ingredientes");

      const preparation =
        document.getElementById("preparacion");

      const contact =
        document.getElementById("contacto");

      if (!hero) return;

      /* MOSTRAR NAVBAR DESPUÉS DEL HERO */

      setShowNavbar(
        window.scrollY > hero.offsetHeight - 200
      );

      /* MOSTRAR HISTORIA */

      if (
        historia &&
        window.scrollY > historia.offsetTop - 400
      ) {

        setShowHistory(true);

      } else {

        setShowHistory(false);
      }

      /* MOSTRAR INGREDIENTES */

      if (
        ingredients &&
        window.scrollY > ingredients.offsetTop - 300
      ) {

        setShowIngredients(true);

      } else {

        setShowIngredients(false);
      }

      /* MOSTRAR PREPARACIÓN */

      if (
        preparation &&
        window.scrollY > preparation.offsetTop - 300
      ) {

        setShowPreparation(true);

      } else {

        setShowPreparation(false);
      }

      /* MOSTRAR CONTACTO */

      if (
        contact &&
        window.scrollY > contact.offsetTop - 300
      ) {

        setShowContact(true);

      } else {

        setShowContact(false);
      }
    };

    window.addEventListener(
      "scroll",
      handleScroll
    );

    return () =>
      window.removeEventListener(
        "scroll",
        handleScroll
      );

  }, []);

  /* SCROLL SUAVE */

  const scrollToSection = (id) => {

    const section =
      document.getElementById(id);

    if (section) {

      section.scrollIntoView({
        behavior: "smooth"
      });
    }
  };

  return (

    <nav
      className={`navbar ${
        showNavbar ? "show" : ""
      }`}
    >

      {/* IZQUIERDA */}

      <div className="navbar-left">

        {/* LOGO PRINCIPAL */}

        {logos[0] && (

  <button
    className="navbar-logo-button"
    onClick={() => scrollToSection("home")}
  >

    <img
      src={cleanPath(logos[0])}
      alt="Logo principal"
    />

  </button>

)}

        {/* LINKS */}

        <div className="navbar-links">

          {showHistory && (

            <button
              onClick={() =>
                scrollToSection("historia")
              }
            >

              HISTORIA

            </button>

          )}

          {showIngredients && (

            <button
              onClick={() =>
                scrollToSection("ingredientes")
              }
            >

              INGREDIENTES

            </button>

          )}

          {showPreparation && (

            <button
              onClick={() =>
                scrollToSection("preparacion")
              }
            >

              PREPARACIÓN

            </button>

          )}

          {showContact && (

            <button
              onClick={() =>
                scrollToSection("contacto")
              }
            >

              CONTACTO

            </button>

          )}

        </div>

      </div>

      {/* DERECHA */}

      <div className="navbar-right">

        {logos.slice(1).map((logo, index) => (

          <a
            key={index}
            href={logoLinks[index]}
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

    </nav>
  );
}

export default Navbar;