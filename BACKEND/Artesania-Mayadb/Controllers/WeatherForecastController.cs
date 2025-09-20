using Artesania_Mayadb.Data;
using Artesania_Mayadb.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace Artesania_Mayadb.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class UsuariosController : ControllerBase
    {
        private readonly AppDbContext _context;

        public UsuariosController(AppDbContext context)
        {
            _context = context;
        }

        // GET: api/Usuarios
        [HttpGet]
        public async Task<IActionResult> GetUsuarios()
        {
            try
            {
                var usuarios = await _context.Usuarios.ToListAsync();
                if (usuarios.Count == 0)
                    return Ok(new { mensaje = "No hay usuarios registrados." });

                return Ok(usuarios);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { mensaje = "Error al obtener usuarios.", error = ex.Message });
            }
        }

        // GET: api/Usuarios/5
        [HttpGet("{id}")]
        public async Task<IActionResult> GetUsuario(int id)
        {
            var usuario = await _context.Usuarios.FindAsync(id);
            if (usuario == null)
                return NotFound(new { mensaje = $"No se encontró usuario con ID {id}" });

            return Ok(usuario);
        }

        // POST: api/Usuarios
        [HttpPost]
        public async Task<IActionResult> AddUsuario(Usuario usuario)
        {
            if (usuario == null)
                return BadRequest(new { mensaje = "Datos del usuario inválidos." });

            try
            {
                _context.Usuarios.Add(usuario);
                await _context.SaveChangesAsync();
                return CreatedAtAction(nameof(GetUsuario), new { id = usuario.Id }, usuario);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { mensaje = "Error al guardar el usuario.", error = ex.Message });
            }
        }

        // PUT: api/Usuarios/5
        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateUsuario(int id, Usuario usuario)
        {
            if (id != usuario.Id)
                return BadRequest(new { mensaje = "El ID del usuario no coincide." });

            var usuarioDb = await _context.Usuarios.FindAsync(id);
            if (usuarioDb == null)
                return NotFound(new { mensaje = $"No se encontró usuario con ID {id}" });

            // Actualizar campos
            usuarioDb.PrimerNombre = usuario.PrimerNombre;
            usuarioDb.SegundoNombre = usuario.SegundoNombre;
            usuarioDb.PrimerApellido = usuario.PrimerApellido;
            usuarioDb.SegundoApellido = usuario.SegundoApellido;
            usuarioDb.NombreUsuario = usuario.NombreUsuario;
            usuarioDb.Email = usuario.Email;
            usuarioDb.Rol = usuario.Rol;
            usuarioDb.Estado = usuario.Estado;

            if (!string.IsNullOrWhiteSpace(usuario.PasswordHash))
            {
                usuarioDb.PasswordHash = usuario.PasswordHash;
            }

            try
            {
                await _context.SaveChangesAsync();
                return Ok(usuarioDb);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { mensaje = "Error al actualizar usuario.", error = ex.Message });
            }
        }

        // DELETE: api/Usuarios/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteUsuario(int id)
        {
            var usuario = await _context.Usuarios.FindAsync(id);
            if (usuario == null)
                return NotFound(new { mensaje = $"No se encontró usuario con ID {id}" });

            _context.Usuarios.Remove(usuario);
            try
            {
                await _context.SaveChangesAsync();
                return NoContent();
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { mensaje = "Error al eliminar usuario.", error = ex.Message });
            }
        }
    }
}
