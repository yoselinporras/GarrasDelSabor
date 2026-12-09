import { motion } from "framer-motion";

import "../../styles/story/mobileStory.css";

function MobileStory({
  historia,
  nombreReceta,
  imagenPortada
}) {

  const cleanText = (text) => {

    if (!text) return "";

    return text
      .replace(/\n/g, "")
      .replace(/\t/g, "")
      .trim();
  };

  return (

    <section
      id="historia"
      className="mobile-story-section"
    >

      {/* TITULO */}

      <motion.h2

        initial={{
          opacity: 0,
          y: 60
        }}

        whileInView={{
          opacity: 1,
          y: 0
        }}

        transition={{
          duration: 1
        }}

        viewport={{
          once: true
        }}
      >

        Una receta con tradición

      </motion.h2>

      {/* IMAGEN */}

      {/* <motion.img

        className="mobile-story-image"

        src={imagenPortada}

        alt={cleanText(nombreReceta)}

        initial={{
          opacity: 0,
          scale: 0.8
        }}

        whileInView={{
          opacity: 1,
          scale: 1
        }}

        transition={{
          duration: 1
        }}

        viewport={{
          once: true
        }}
      /> */}

      {/* TEXTO */}

      <motion.p

        className="mobile-story-text"

        initial={{
          opacity: 0,
          y: 60
        }}

        whileInView={{
          opacity: 1,
          y: 0
        }}

        transition={{
          duration: 1,
          delay: 0.2
        }}

        viewport={{
          once: true
        }}
      >

        {cleanText(historia)}

      </motion.p>

      {/* FLECHA */}

    </section>
  );
}

export default MobileStory;