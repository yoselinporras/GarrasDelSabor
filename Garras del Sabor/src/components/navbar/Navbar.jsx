import { useMediaQuery } from "react-responsive";

import DesktopNavbar from "./DesktopNavbar";
import MobileNavbar from "./MobileNavbar";

function Navbar({ logos = [], api }) {

  const isMobile = useMediaQuery({ maxWidth: 768 });

  return (
    <>
      {isMobile ? (
        <MobileNavbar logos={logos} api={api} />
      ) : (
        <DesktopNavbar logos={logos} api={api} />
      )}
    </>
  );
}

export default Navbar;