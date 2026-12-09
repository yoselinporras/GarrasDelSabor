import { useState } from "react";
import TermsModal from "../TermsModal";
import MobileFooter from "./MobileFooter";
import DesktopFooter from "./DesktopFooter";
import { useMediaQuery } from "react-responsive";

function Footer({ terminos }) {

  const isMobile = useMediaQuery({ maxWidth: 768 });
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      {/* MODAL GLOBAL */}
      <TermsModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        terminos={terminos}
      />

      {isMobile ? (
        <MobileFooter
          onOpenTerms={() => setIsModalOpen(true)}
          terminos={terminos}
        />
      ) : (
        <DesktopFooter
          onOpenTerms={() => setIsModalOpen(true)}
          terminos={terminos}
        />
      )}
    </>
  );
}

export default Footer;