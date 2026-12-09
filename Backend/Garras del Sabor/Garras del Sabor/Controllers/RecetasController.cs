using Garras_del_Sabor.Services;
using Microsoft.AspNetCore.Mvc;

namespace Garras_del_Sabor.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class RecetasController : Controller
    {
        private readonly XmlRecetaService _service;

        public RecetasController(
            XmlRecetaService service)
        {
            _service = service;
        }

        [HttpGet]
        public IActionResult Obtener()
        {
            var receta =
                _service.ObtenerReceta();

            return Ok(receta);
        }
    }
}
