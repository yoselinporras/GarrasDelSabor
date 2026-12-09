using Garras_del_Sabor.Models;
using System.Xml.Linq;

namespace Garras_del_Sabor.Services
{
    public class XmlRecetaService
    {
        private readonly string _ruta =
            "Data/recetas.xml";

        public Receta ObtenerReceta()
        {
            XDocument doc = XDocument.Load(_ruta);

            var receta = new Receta
            {
                Pagina =
                    doc.Root.Element("Pagina")?.Value,

                Descripcion =
                    doc.Root.Element("Descripcion")?.Value,
                
                NombreReceta =
                    doc.Root.Element("NombreReceta")?.Value,

                Historia =
                    doc.Root.Element("historia")?.Value,

                ImagenPortada =
                    doc.Root.Element("ImagenPortada")?.Value,

                Logos = doc.Root
                    .Element("Logos")
                    .Elements("Logo")
                    .Select(l => l.Value)
                    .ToList(),

                Terminos =
                    doc.Root.Element("Terminos")?.Value,

                Ingredientes = doc.Root
                    .Element("Ingredientes")
                    .Elements("Ingrediente")
                    .Select(i => new Ingrediente
                    {
                        Nombre =
                            i.Element("Nombre")?.Value,

                        Imagen =
                            i.Element("Imagen")?.Value
                    }).ToList(),

                Pasos = doc.Root
                    .Element("Pasos")
                    .Elements("Paso")
                    .Select(p => new Paso
                    {
                        Descripcion =
                            p.Element("Descripcion")?.Value,

                        Imagen =
                            p.Element("Imagen")?.Value
                    }).ToList()
            };

            return receta;
        }
    }
}