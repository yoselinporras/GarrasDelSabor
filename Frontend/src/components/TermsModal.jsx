import "../styles/termsModal.css";

function TermsModal({
  isOpen,
  onClose,
  terminos
}) {

  if (!isOpen) return null;

  const cleanText = (text) => {

    if (!text) return "";

    return text
      .replace(/\n/g, "")
      .replace(/\t/g, "")
      .trim();
  }; 

  return (

    <div className="modal-overlay">

      <div className="modal-content">

        {/* BOTON CERRAR */}

        <button
          className="close-button"
          onClick={onClose}
        >
          ✕
        </button>

        <h2>
          Términos y Condiciones
        </h2>

        <p>
          {cleanText(terminos)}
        </p>

      </div>

    </div>
  );
}

export default TermsModal;