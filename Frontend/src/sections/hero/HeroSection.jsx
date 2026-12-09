import { useMediaQuery } from "react-responsive";

import DesktopHero from "./DesktopHero";
import MobileHero from "./MobileHero";

function HeroSection({
  pagina,
  descripcion,
  nombreReceta,
  imagenPortada
}) {
  const isMobile = useMediaQuery({ maxWidth: 768 });

  const heroProps = {
    pagina,
    descripcion,
    nombreReceta,
    imagenPortada
  };

  return (
    <>
      {isMobile ? (
        <MobileHero {...heroProps} />
      ) : (
        <DesktopHero {...heroProps} />
      )}
    </>
  );
}

export default HeroSection;