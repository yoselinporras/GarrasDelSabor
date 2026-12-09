import { motion } from "framer-motion";

function StepGroup({
  left,
  center,
  right
}) {

  const renderCard = (
    step,
    delay = 0
  ) => {

    if (!step) return null;

    return (

      <motion.div

        className="step-card"

        initial={{
          opacity: 0,
          y: 120
        }}

        whileInView={{
          opacity: 1,
          y: 0
        }}

        transition={{
          duration: 1,
          delay
        }}

        viewport={{
          once: true,
          amount: 0.3
        }}
      >       

        {/* TEXTO */}

        <div className="step-text">

          <p>{step.text}</p>

        </div>

        {/* IMAGEN */}

        <div className="step-image-container">

          <img
            src={step.image}
            alt={step.text}
          />

        </div>

      </motion.div>
    );
  };

  return (

    <section className="step-group">

      {renderCard(left)}

      {renderCard(center, 0.2)}

      {renderCard(right, 0.4)}

    </section>
  );
}

export default StepGroup;