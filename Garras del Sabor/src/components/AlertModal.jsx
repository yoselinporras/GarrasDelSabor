import { motion, AnimatePresence } from "framer-motion";

import "../styles/alertModal.css";

function AlertModal({
  isOpen,
  onClose,
  message
}) {

  return (

    <AnimatePresence>

      {isOpen && (

        <motion.div

          className="alert-overlay"

          initial={{ opacity: 0 }}

          animate={{ opacity: 1 }}

          exit={{ opacity: 0 }}

        >

          <motion.div

            className="alert-modal"

            initial={{
              opacity: 0,
              scale: 0.8,
              y: 40
            }}

            animate={{
              opacity: 1,
              scale: 1,
              y: 0
            }}

            exit={{
              opacity: 0,
              scale: 0.8
            }}

            transition={{
              duration: 0.35
            }}

          >

            {/* CERRAR */}

            <button
              className="alert-close"
              onClick={onClose}
            >

              ✕

            </button>

            {/* MENSAJE */}

            <p>{message}</p>

          </motion.div>

        </motion.div>

      )}

    </AnimatePresence>
  );
}

export default AlertModal;