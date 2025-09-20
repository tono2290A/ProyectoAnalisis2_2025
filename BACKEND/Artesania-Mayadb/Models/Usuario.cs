using System.ComponentModel.DataAnnotations.Schema;

namespace Artesania_Mayadb.Models
{
    public class Usuario
    {
        public int Id { get; set; }
        public string PrimerNombre { get; set; } = null!;
        public string SegundoNombre { get; set; } = string.Empty;
        public string PrimerApellido { get; set; } = null!;
        public string SegundoApellido { get; set; } = string.Empty;
        public string NombreUsuario { get; set; } = null!;
        public string Email { get; set; } = null!;
        public string PasswordHash { get; set; } = null!;
        public string Rol { get; set; } = "Empleado";

        // Esta propiedad mapea el NVARCHAR "true"/"false"
        public string Estado { get; set; } = "true";

        // Esta propiedad no se mapea a la DB y devuelve boolean
        [NotMapped]
        public bool EstadoBool
        {
            get => Estado?.ToLower() == "true";
            set => Estado = value ? "true" : "false";
        }
    }
}
