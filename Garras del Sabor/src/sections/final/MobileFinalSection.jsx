import { useState } from "react";
import { motion } from "framer-motion";

import "../../styles/final/mobileFinal.css";

import TermsModal from "../../components/TermsModal";
import AlertModal from "../../components/AlertModal";

function MobileFinalSection({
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

  const cleanText = (text) =>
    text ? text.replace(/\n/g, "").replace(/\t/g, "").trim() : "";

  const cleanPath = (path) =>
    path ? path.trim() : "";

  // ENVIAR FORM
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
    <section id="contacto" className="mobile-final">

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

      {/* TITULO */}
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        ¿Te gustó esta receta?
      </motion.h2>

      {/* CONTENIDO */}
      <motion.div
        className="mobile-final-content"
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
      >

        <div className="mobile-final-layout">

          <div className="mobile-side-image">
            <img
              src={cleanPath(imagenPortada)}
              alt={cleanText(titulo)}
            />
          </div>

          <p>
            Si quieres descubrir más platos como este,
            regístrate aquí y no te pierdas ninguna novedad.
          </p>

        </div>
      </motion.div>

      {/* FORMULARIO */}
      <motion.form
        className="mobile-final-form"
        onSubmit={handleSubmit}
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.2 }}
        viewport={{ once: true }}
      >

        {/* NOMBRE */}
        <input
          type="text"
          placeholder="Nombre"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          required
        />

        {/* CORREO */}
        <input
          type="email"
          placeholder="Correo"
          value={correo}
          onChange={(e) => setCorreo(e.target.value)}
          required
        />

        {/* CHECKBOX */}
        <label className="mobile-checkbox">

          <input
            type="checkbox"
            checked={aceptaTerminos}
            onChange={(e) =>
              setAceptaTerminos(e.target.checked)
            }
          />

          <span
            onClick={() => setShowTerms(true)}
            style={{
              textDecoration: "underline",
              cursor: "pointer"
            }}
          >
            He leído y acepto los Términos y Condiciones
          </span>

        </label>

        {/* BOTON */}
        <button type="submit">
          Enviar
        </button>

      </motion.form>

      {/* MODAL */}
      <TermsModal
        isOpen={showTerms}
        onClose={() => setShowTerms(false)}
        terminos={terminos}
      />

    </section>
  );
}

export default MobileFinalSection;