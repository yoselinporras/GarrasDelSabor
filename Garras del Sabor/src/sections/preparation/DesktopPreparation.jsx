import "../../styles/preparation/preparation.css";
import StepGroup from "../../components/StepGroup";

function DesktopPreparation({
  pasos = []
}) {

  const cleanText = (text) => {
    if (!text) return "";
    return text.replace(/\n/g, "").replace(/\t/g, "").trim();
  };

  const cleanPath = (path) => {
    if (!path) return "";
    return path.trim();
  };

  if (!Array.isArray(pasos) || pasos.length === 0) return null;

  const grupos = [];

  for (let i = 0; i < pasos.length; i += 3) {
    grupos.push(pasos.slice(i, i + 3));
  }

  return (
    <section id="preparacion" className="preparation-wrapper">

      <div className="preparation-title-container">
        <h2 className="preparation-title">
          PREPARACIÓN
        </h2>
      </div>

      {grupos.map((grupo, index) => (
        <StepGroup
          key={index}
          left={grupo[0] && {
            text: cleanText(grupo[0].descripcion),
            image: cleanPath(grupo[0].imagen)
          }}
          center={grupo[1] && {
            text: cleanText(grupo[1].descripcion),
            image: cleanPath(grupo[1].imagen)
          }}
          right={grupo[2] && {
            text: cleanText(grupo[2].descripcion),
            image: cleanPath(grupo[2].imagen)
          }}
        />
      ))}

    </section>
  );
}

export default DesktopPreparation;