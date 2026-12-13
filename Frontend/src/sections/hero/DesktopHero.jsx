import { motion } from "framer-motion";
import "../../styles/hero/hero.css";
import PlatoPortada from "../../components/PlatoPortada";

function DesktopHero({ pagina, descripcion, nombreReceta, imagenPortada }) {
  const cleanText = (text) => {
    if (!text) return "";

    return text.replace(/\n/g, "").replace(/\t/g, "").trim();
  };

  return (
    <section className="hero" id="home">
      {/* LOGO */}

      <motion.h1
        className="hero-logo"
        initial={{ opacity: 0, y: 80 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 1,
          delay: 0.3,
          ease: "easeOut",
        }}
      >
        {cleanText(pagina)}
      </motion.h1>

      {/* SUBTITULO */}

      <motion.h2
        className="hero-subtitle"
        initial={{ opacity: 0, y: 80 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 1,
          delay: 0.8,
          ease: "easeOut",
        }}
      >
        {cleanText(descripcion)}
      </motion.h2>

      {/* IMAGEN */}

      <PlatoPortada
        className="hero-image"
        alt={cleanText(nombreReceta)}
        initial={{
          opacity: 0,
          y: 80,
          scale: 0.9,
        }}
        animate={{
          opacity: 1,
          y: 0,
          scale: 1,
        }}
        transition={{
          duration: 1.2,
          delay: 1.4,
          ease: "easeOut",
        }}
      />

      {/* NOMBRE RECETA */}

      <motion.h3
        className="hero-recipe"
        initial={{
          opacity: 0,
          y: 80,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: 1,
          delay: 2,
          ease: "easeOut",
        }}
      >
        {cleanText(nombreReceta)}
      </motion.h3>

      <motion.div
        className="scroll-indicator"
        initial={{
          opacity: 0,
        }}
        animate={{
          opacity: 1,
          y: [0, 12, 0],
        }}
        transition={{
          delay: 2.6,
          duration: 1.8,
          repeat: Infinity,
        }}
      >
        ↓
      </motion.div>
    </section>
  );
}

export default DesktopHero;
