import { motion } from "framer-motion";
import "../../styles/preparation/mobilePreparation.css";

function MobilePreparation({ pasos = [] }) {

  const cleanText = (text) =>
    text ? text.replace(/\n/g, "").replace(/\t/g, "").trim() : "";

  return (
    <section id="preparacion" className="mobile-preparation">

      {/* TITULO */}
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        PREPARACIÓN
      </motion.h2>

      {/* PASOS */}
      {pasos.map((step, index) => (
        <motion.div
          key={index}
          className="step-card"
          initial={{
            opacity: 0,
            x: index % 2 === 0 ? -120 : 120
          }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, amount: 0.4 }}
        >

          <p>{cleanText(step.descripcion)}</p>

          <img
            src={step.imagen}
            alt={cleanText(step.descripcion)}
          />

        </motion.div>
      ))}

    </section>
  );
}

export default MobilePreparation;