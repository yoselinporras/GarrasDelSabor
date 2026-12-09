import { useState } from "react";
import TermsModal from "../TermsModal";
import "../../styles/footer/footer.css";

function Footer({ terminos }) {

  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      {/* MODAL */}
      <TermsModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        terminos={terminos}
      />

      <footer className="footer">

        {/* IZQUIERDA */}
        <div className="footer-left">
          <p>Visita las redes sociales de los creadores de esta página</p>
        </div>

        {/* DERECHA */}
        <div className="footer-right">

          <a href="#">Don Pepe ↗</a>
          <a href="https://elguche.com/">elguche.com ↗</a>

          <button
            className="terms-button"
            onClick={() => setIsModalOpen(true)}
          >
            Términos y condiciones
          </button>

        </div>

      </footer>
    </>
  );
}

export default Footer;