/*
 * Datos de la receta que antes entregaba la API (Backend/Data/recetas.xml).
 * Las imágenes están en Frontend/public/Images.
 */
class RecetaData {
  // Ruta donde se publica el sitio (por ejemplo "/GarrasDelSabor"), sin "/" al final.
  static rutaBase = import.meta.env.BASE_URL.replace(/\/$/, "");

  static pagina = "Garras del Sabor";

  static descripcion = "Receta del dia de hoy";

  static nombreReceta = "Picadillo de Cáscara de Plátano";

  // Foto fija del plato: se muestra mientras carga el video.
  static imagenPortada = "/Images/recetas/picadillo.png";

  // Video del plato (antes era un GIF de 41 MB).
  static videoPortada = "/Images/recetas/picadillo.mp4";

  static historia =
    "El picadillo de cáscara de plátano verde es una receta tradicional costarricense que aprovecha ingredientes que normalmente son desechados, transformándolos en un platillo lleno de sabor y tradición. Esta preparación representa la cocina rural de muchas comunidades de Turrialba, donde el aprovechamiento de ingredientes y las recetas familiares forman parte de la identidad gastronómica local.";

  static logos = [
    "/Images/logos/garrasSabor.png",
    "/Images/logos/donpepe.png",
    "/Images/logos/elguche.png",
  ];

  static terminos = [
    "TÉRMINOS Y CONDICIONES DE USO Y POLÍTICA DE PRIVACIDAD.",
    "Última actualización: Mayo de 2026.",
    "Bienvenido a Garras del Sabor. Al utilizar nuestra plataforma y registrar tus datos, aceptas cumplir y estar sujeto a los siguientes términos y condiciones. Por favor, leelos atentamente antes de continuar.",
    "1. Uso de tus Datos: Al marcar la casilla, nos autorizas de forma expresa a usar tus datos personales (nombre, correo, etc.) exclusivamente para gestionar tu cuenta, personalizar tu experiencia con nuestro contenido y enviarte novedades del servicio.",
    "2. Privacidad y Seguridad: Tu información está segura con nosotros. No compartiremos, venderemos ni cederemos tus datos a terceros bajo ninguna circunstancia, salvo por obligación legal.",
    "3. Tus Derechos: Podés pedir el acceso, la corrección o la eliminación total de tus datos de nuestra base de datos en cualquier momento escribiéndonos a garrasdelsabor@gmail.com",
    "4. Propiedad Intelectual: Todo el diseño, logos, fotos y contenido culinario de la plataforma son propiedad exclusiva de Garras del Sabor. Queda prohibida su copia o reproducción sin permiso.",
  ].join(" ");

  static ingredientes = [
    { nombre: "De 4 a 5 cáscaras de plátano verde", imagen: "/Images/ingredientes/platano.png" },
    { nombre: "1 lata atún", imagen: "/Images/ingredientes/atun.png" },
    { nombre: "1 Tomate", imagen: "/Images/ingredientes/tomate.png" },
    { nombre: "½ Cebolla", imagen: "/Images/ingredientes/cebolla.webp" },
    { nombre: "1 Chile", imagen: "/Images/ingredientes/chileDulce.png" },
    { nombre: "2 dientes de ajo", imagen: "/Images/ingredientes/ajo.png" },
    { nombre: "Aceite", imagen: "/Images/ingredientes/aceite.png" },
    { nombre: "Sal", imagen: "/Images/ingredientes/sal.webp" },
  ];

  static pasos = [
    { descripcion: "1. Lavar bien las cáscaras de plátano.", imagen: "/Images/pasos/paso1.png" },
    { descripcion: "2. Colocar las cáscaras en una olla con agua y hervirlas, luego se retiran las cáscaras del agua.", imagen: "/Images/pasos/paso2.png" },
    { descripcion: "3. Picar las cáscaras en trozos pequeños.", imagen: "/Images/pasos/paso4.png" },
    { descripcion: "4. Picar el chile dulce, la cebolla y el ajo en trozos pequeños.", imagen: "/Images/pasos/paso5.png" },
    { descripcion: "5. En un sartén, sofreír cebolla, chile dulce, ajo al gusto", imagen: "/Images/pasos/paso6.png" },
    { descripcion: "6. Agregar las cáscaras picadas.", imagen: "/Images/pasos/paso7.png" },
    { descripcion: "7. Incorporar la sardina o el atún.", imagen: "/Images/pasos/paso8.png" },
    { descripcion: "8. Agregarle sal al gusto y revolver.", imagen: "/Images/pasos/paso9.png" },
    { descripcion: "9. Cocinar todo junto hasta obtener la textura de un picadillo. ¡Y listo! Solo queda emplatar y deleitarse con este exquisito picadillo.", imagen: "/Images/pasos/picadillo.png" },
  ];

  // Convierte "/Images/..." en la ruta completa dentro del sitio publicado.
  static imagen(ruta) {
    if (!ruta) return "";
    return `${RecetaData.rutaBase}${ruta.startsWith("/") ? ruta : `/${ruta}`}`;
  }
}

export default RecetaData;
