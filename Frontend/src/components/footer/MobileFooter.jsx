import "../../styles/footer/mobileFooter.css";

function MobileFooter({ onOpenTerms }) {

  return (
    <footer className="mobile-footer">

      <p className="footer-text">
        Visita las redes sociales
        de los creadores de esta página
      </p>

      <div className="mobile-footer-links">
        <a href="#">Don Pepe ↗</a>
        <a href="https://elguche.com/">elguche.com ↗</a>
      </div>

      <button
        className="terms-button"
        onClick={onOpenTerms}
      >
        Términos y condiciones
      </button>

    </footer>
  );
}

export default MobileFooter;