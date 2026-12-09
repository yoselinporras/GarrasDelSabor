import { useMediaQuery } from "react-responsive";

import DesktopPreparation from "./DesktopPreparation";
import MobilePreparation from "./MobilePreparation";

function PreparationSection(props) {

  const isMobile = useMediaQuery({ maxWidth: 768 });

   console.log("HERO PROPS:", props);
  return isMobile ? (
    <MobilePreparation {...props} />
  ) : (
    <DesktopPreparation {...props} />
  );
}

export default PreparationSection;