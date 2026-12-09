namespace Garras_del_Sabor.Models
{
    public class Receta
    {
        public string Pagina { get; set; }

        public string Descripcion { get; set; }

        public string NombreReceta { get; set; }

        public string Historia { get; set; }

        public string ImagenPortada { get; set; }

        public List<string> Logos { get; set; }

        public string Terminos { get; set; }

        public List<Ingrediente> Ingredientes { get; set; }

        public List<Paso> Pasos { get; set; }

    }
}
