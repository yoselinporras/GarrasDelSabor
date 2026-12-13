import RecetaData from "./data/RecetaData";
import PreparationSection from "./sections/preparation/PreparationSection";
import Navbar from "./components/navbar/Navbar";
import Footer from "./components/footer/Footer";
import IngredientsSection from "./sections/ingredients/Ingredients";
import HeroSection from "./sections/hero/HeroSection";
import FinalSection from "./sections/final/FinalSection";
import StorySection from "./sections/story/StorySection";

function App() {
  // Los datos vienen de la clase RecetaData (src/data/RecetaData.js), ya no de la API.
  const API = RecetaData.rutaBase;

  const cleanText = (text) => {
    if (!text) return "";
    return text.replace(/\n/g, "").replace(/\t/g, "").trim();
  };

  const cleanPath = (path) => RecetaData.imagen(path);

  const safeReceta = RecetaData;

  return (
    <main className="app-container">
      {/* NAVBAR */}

      <Navbar logos={safeReceta.logos.map(cleanText)} api={API} />

      {/* HERO */}

      <HeroSection
        pagina={cleanText(safeReceta.pagina)}
        descripcion={cleanText(safeReceta.descripcion)}
        nombreReceta={cleanText(safeReceta.nombreReceta)}
        imagenPortada={cleanPath(safeReceta.imagenPortada)}
      />

      <StorySection
        historia={cleanText(safeReceta.historia)}
        nombreReceta={cleanText(safeReceta.nombreReceta)}
        imagenPortada={cleanPath(safeReceta.imagenPortada)}
      />

      {/* INGREDIENTES */}

      <IngredientsSection
        ingredientes={safeReceta.ingredientes.map((i) => ({
          nombre: cleanText(i.nombre),
          imagen: cleanPath(i.imagen),
        }))}
        api={API}
      />

      {/* PREPARACIÓN */}

      <PreparationSection
        pasos={safeReceta.pasos.map((p) => ({
          descripcion: cleanText(p.descripcion),
          imagen: cleanPath(p.imagen),
        }))}
        api={API}
      />

      {/* FINAL */}

      <FinalSection
        titulo={cleanText(safeReceta.nombreReceta)}
        terminos={cleanText(safeReceta.terminos)}
        imagenPortada={cleanPath(safeReceta.imagenPortada)}
      />

      {/* FOOTER */}

      <Footer terminos={cleanText(safeReceta.terminos)} />
    </main>
  );
}

export default App;
