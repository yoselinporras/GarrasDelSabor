import { motion } from "framer-motion";

import RecetaData from "../data/RecetaData";

/*
 * Video del plato que se repite en el inicio, la historia y el formulario final.
 * Va recortado en círculo (clase "plato-circulo") para que no se vea el fondo verde del video.
 * Acepta las mismas propiedades de animación que motion.img (initial, animate, transition...).
 */
function PlatoPortada({ className = "", alt = "", ...props }) {
  return (
    <motion.video
      className={`plato-circulo ${className}`.trim()}
      src={RecetaData.imagen(RecetaData.videoPortada)}
      poster={RecetaData.imagen(RecetaData.imagenPortada)}
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      aria-label={alt}
      {...props}
    />
  );
}

export default PlatoPortada;
