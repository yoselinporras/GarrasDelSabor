import { useMediaQuery } from "react-responsive";

import DesktopIngredients from "./DesktopIngredients";
import MobileIngredients from "./MobileIngredients";

function IngredientsSection(props) {

  const isMobile = useMediaQuery({ maxWidth: 768 });

  return isMobile ? (
    <MobileIngredients {...props} />
  ) : (
    <DesktopIngredients {...props} />
  );
}

export default IngredientsSection;