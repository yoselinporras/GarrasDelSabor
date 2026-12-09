import { motion } from "framer-motion";

import "../../styles/ingredients/desktopIngredients.css";

function DesktopIngredients({ ingredientes = [] }) {

  const cleanText = (text) =>
    text ? text.replace(/\n/g, "").replace(/\t/g, "").trim() : "";

  const cleanPath = (path) =>
    path ? path.trim() : "";

  return (

    <section
      id="ingredientes"
      className="ingredients-wrapper"
    >

      {/* TITULO FIJO */}

      <div className="ingredients-title-container">

        <h2 className="ingredients-title">
          INGREDIENTES
        </h2>

      </div>

      {/* INGREDIENTES */}

      <div className="ingredients-list">

        {ingredientes.map((item, index) => (

          <motion.div

            key={index}

            className="ingredient"

            initial={{
              opacity: 0,
              x: -120
            }}

            whileInView={{
              opacity: 1,
              x: 0
            }}

            transition={{
              duration: 0.8
            }}

            viewport={{
              once: true,
              amount: 0.5
            }}

          >

            <img
              src={cleanPath(item.imagen)}
              alt={cleanText(item.nombre)}
            />

            <p>{cleanText(item.nombre)}</p>

          </motion.div>

        ))}

      </div>

    </section>
  );
}

export default DesktopIngredients;