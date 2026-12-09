import { useMediaQuery } from "react-responsive";

import DesktopStory from "./DesktopStory";
import MobileStory from "./MobileStory";

function StorySection(props) {

  const isMobile = useMediaQuery({
    maxWidth: 768
  });

  return isMobile ? (

    <MobileStory {...props} />

  ) : (

    <DesktopStory {...props} />

  );
}

export default StorySection;