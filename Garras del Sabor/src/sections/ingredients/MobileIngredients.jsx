import { motion } from "framer-motion";
import "../../styles/ingredients/mobileIngredients.css";

function MobileIngredients({ ingredientes = [] }) {

  const cleanText = (text) =>
    text ? text.replace(/\n/g, "").replace(/\t/g, "").trim() : "";

  return (
    <section id="ingredientes" className="mobile-ingredients">

      {/* TITULO */}
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        INGREDIENTES
      </motion.h2>

      {/* CARDS */}
      {ingredientes.map((ingredient, index) => (
        <motion.div
          key={index}
          className="ingredient-card"
          initial={{
            opacity: 0,
            x: index % 2 === 0 ? -120 : 120
          }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, amount: 0.4 }}
        >
          <img
            src={ingredient.imagen}
            alt={cleanText(ingredient.nombre)}
          />

          <p>{cleanText(ingredient.nombre)}</p>
        </motion.div>
      ))}

    </section>
  );
}

export default MobileIngredients;