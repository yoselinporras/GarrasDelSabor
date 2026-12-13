import "../../styles/story/story.css";
import { motion } from "framer-motion";
import PlatoPortada from "../../components/PlatoPortada";

function DesktopStory({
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
      className="story-section"
    >

      {/* TEXTO */}

      <motion.div
        className="story-text"

        initial={{
          opacity: 0,
          x: -120
        }}

        whileInView={{
          opacity: 1,
          x: 0
        }}

        transition={{
          duration: 1
        }}

        viewport={{
          once: true
        }}
      >

        <h2>
          Una receta con tradición
        </h2>

        {
          cleanText(historia)
            .split(". ")
            .map((texto, index) => (

              <p key={index}>
                {texto}.
              </p>
            ))
        }

      </motion.div>

      {/* IMAGEN */}

      <motion.div
        className="story-image"

        initial={{
          opacity: 0,
          x: 120
        }}

        whileInView={{
          opacity: 1,
          x: 0
        }}

        transition={{
          duration: 1
        }}

        viewport={{
          once: true
        }}
      >

        <PlatoPortada
          alt={cleanText(nombreReceta)}
        />

      </motion.div>

    </section>
  );
}

export default DesktopStory;