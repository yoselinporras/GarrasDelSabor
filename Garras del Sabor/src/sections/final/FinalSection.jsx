import { useMediaQuery } from "react-responsive";

import DesktopFinalSection from "./DesktopFinalSection";
import MobileFinalSection from "./MobileFinalSection";

function FinalSection(props) {

  const isMobile = useMediaQuery({ maxWidth: 768 });

  return isMobile ? (
    <MobileFinalSection {...props} />
  ) : (
    <DesktopFinalSection {...props} />
  );
}

export default FinalSection;