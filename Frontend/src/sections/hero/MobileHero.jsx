import { motion } from "framer-motion";
import "../../styles/hero/mobileHero.css";

function MobileHero({
  pagina,
  descripcion,
  nombreReceta,
  imagenPortada
}) {

  const cleanText = (text) =>
    text ? text.replace(/\n/g, "").replace(/\t/g, "").trim() : "";

  const cleanPath = (path) =>
    path ? path.trim() : "";

  return (
    <section className="mobile-hero" id="home">

      {/* NOMBRE */}
      <motion.h2
        className="mobile-brand"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        {cleanText(pagina)}
      </motion.h2>

      {/* SUBTITULO */}
      <motion.p
        className="mobile-subtitle"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.3 }}
      >
        {cleanText(descripcion)}
      </motion.p>

      {/* IMAGEN */}
      <motion.img
        className="mobile-dish"
        src={cleanPath(imagenPortada)}
        alt={cleanText(nombreReceta)}
        initial={{ opacity: 0, y: 80 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.6 }}
      />

      {/* TITULO */}
      <motion.h1
        className="mobile-title"
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 1 }}
      >
        {cleanText(nombreReceta)}
      </motion.h1>

      <motion.div

        className="mobile-scroll-indicator"

        animate={{
          y: [0, 10, 0]
        }}

        transition={{
          duration: 1.6,
          repeat: Infinity
        }}
      >

        ↓

      </motion.div>

    </section>
  );
}

export default MobileHero;