using Microsoft.AspNetCore.Mvc;
using System.Xml.Linq;
using Garras_del_Sabor.Models;

namespace Garras_del_Sabor.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class UsuariosController : ControllerBase
    {
        private readonly string rutaXml = "Data/usuarios.xml";

        [HttpPost]
        public IActionResult GuardarUsuario([FromBody] Usuario usuario)
        {
            if (!System.IO.File.Exists(rutaXml))
            {
                var nuevoXml = new XDocument(
                    new XElement("usuarios")
                );

                nuevoXml.Save(rutaXml);
            }

            var xml = XDocument.Load(rutaXml);

            xml.Root.Add(
                new XElement("usuario",
                    new XElement("nombre", usuario.Nombre),
                    new XElement("correo", usuario.Correo)
                )
            );

            xml.Save(rutaXml);

            return Ok(new
            {
                mensaje = "Usuario guardado correctamente"
            });
        }
    }
}