import { useState } from "react";
import { motion } from "framer-motion";

import "../../styles/final/final.css";

import TermsModal from "../../components/TermsModal";
import AlertModal from "../../components/AlertModal";

function DesktopFinalSection({
  titulo,
  terminos,
  imagenPortada
}) {

  const [showTerms, setShowTerms] = useState(false);

  // FORM
  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [aceptaTerminos, setAceptaTerminos] = useState(false);

  // ALERTAS
  const [showTermsAlert, setShowTermsAlert] = useState(false);
  const [showSuccessAlert, setShowSuccessAlert] = useState(false);

  const cleanText = (text) => {
    if (!text) return "";

    return text
      .replace(/\n/g, "")
      .replace(/\t/g, "")
      .trim();
  };

  // ENVIAR FORMULARIO
  const handleSubmit = async (e) => {

    e.preventDefault();

    // ❌ NO ACEPTÓ TERMINOS
    if (!aceptaTerminos) {

      setShowTermsAlert(true);

      setTimeout(() => {
        setShowTermsAlert(false);
      }, 1800);

      return;
    }

    try {

      const response = await fetch(
        "https://localhost:7073/api/Usuarios",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json"
          },

          body: JSON.stringify({
            nombre,
            correo
          })
        }
      );

      const data = await response.json();

      console.log(data);

      // ✅ ALERTA EXITO
      setShowSuccessAlert(true);

      setTimeout(() => {
        setShowSuccessAlert(false);
      }, 1800);

      // LIMPIAR FORM
      setNombre("");
      setCorreo("");
      setAceptaTerminos(false);

    } catch (error) {

      console.error(error);

      setShowTermsAlert(true);

      setTimeout(() => {
        setShowTermsAlert(false);
      }, 1800);
    }
  };

  return (

    <section id="contacto" className="final-section">

      {/* ALERTA TERMINOS */}
      <AlertModal
        isOpen={showTermsAlert}
        message="Acepta los términos y condiciones"
      />

      {/* ALERTA EXITO */}
      <AlertModal
        isOpen={showSuccessAlert}
        message="¡Gracias por registrarte!"
      />

      {/* HEADER */}
      <motion.div
        className="final-header"
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
      >

        <h2>
          ¿Te gustó esta receta?
        </h2>

        <p>
          Si quieres descubrir más platos como este,
          regístrate aquí y no te pierdas ninguna novedad.
        </p>

      </motion.div>

      {/* CONTENIDO */}
      <div className="final-content">

        {/* IMAGEN */}
        <motion.div
          className="final-image"
          initial={{ opacity: 0, y: 120 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >

          <img
            src={imagenPortada}
            alt={cleanText(titulo)}
          />

        </motion.div>

        {/* FORMULARIO */}
        <motion.form
          className="final-form"
          onSubmit={handleSubmit}
          initial={{ opacity: 0, x: 120 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          viewport={{ once: true }}
        >

          {/* NOMBRE */}
          <div className="input-group">

            <label>
              Nombre:
            </label>

            <input
              type="text"
              value={nombre}
              onChange={(e) =>
                setNombre(e.target.value)
              }
              required
            />

          </div>

          {/* CORREO */}
          <div className="input-group">

            <label>
              Correo:
            </label>

            <input
              type="email"
              value={correo}
              onChange={(e) =>
                setCorreo(e.target.value)
              }
              required
            />

          </div>

          {/* CHECKBOX */}
          <div className="checkbox-group">

            <input
              type="checkbox"
              checked={aceptaTerminos}
              onChange={(e) =>
                setAceptaTerminos(e.target.checked)
              }
            />

            <p
              onClick={() => setShowTerms(true)}
              style={{
                cursor: "pointer",
                textDecoration: "underline"
              }}
            >
              He leído y acepto los Términos y Condiciones
            </p>

          </div>

          {/* BOTON */}
          <button type="submit">
            Enviar
          </button>

        </motion.form>

      </div>

      {/* MODAL */}
      <TermsModal
        isOpen={showTerms}
        onClose={() => setShowTerms(false)}
        terminos={terminos}
      />

    </section>
  );
}

export default DesktopFinalSection;