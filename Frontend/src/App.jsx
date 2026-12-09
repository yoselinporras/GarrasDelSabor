import { useEffect, useState } from "react";

import PreparationSection from "./sections/preparation/PreparationSection";
import Navbar from "./components/navbar/Navbar";
import Footer from "./components/footer/Footer";
import IngredientsSection from "./sections/ingredients/Ingredients";
import HeroSection from "./sections/hero/HeroSection";
import FinalSection from "./sections/final/FinalSection";
import StorySection from "./sections/story/StorySection";

function App() {
  const [receta, setReceta] = useState(null);

  const API = "https://localhost:7073";

  const cleanText = (text) => {
    if (!text) return "";
    return text.replace(/\n/g, "").replace(/\t/g, "").trim();
  };

  const cleanPath = (path) => {
    if (!path) return "";
    return `${API}${path.startsWith("/") ? path : `/${path}`}`;
  };

  useEffect(() => {
    fetch(`${API}/api/Recetas`)
      .then((res) => res.json())
      .then((data) => {
        console.log("RESPUESTA BACKEND:", data);
        setReceta(data);
      })
      .catch((err) => console.error(err));
  }, []);

  if (!receta) {
    return <h1>Cargando...</h1>;
  }

  const safeReceta = {
    logos: receta?.logos ?? [],
    ingredientes: receta?.ingredientes ?? [],
    pasos: receta?.pasos ?? [],
    pagina: receta?.pagina ?? "",
    descripcion: receta?.descripcion ?? "",
    nombreReceta: receta?.nombreReceta ?? "",
    terminos: receta?.terminos ?? "",
    imagenPortada: receta?.imagenPortada ?? "",
    historia: receta?.historia ?? "",
  };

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
