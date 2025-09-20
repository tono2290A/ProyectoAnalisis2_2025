using Artesania_Mayadb.Models;
using Microsoft.EntityFrameworkCore;
using System.Collections.Generic;

namespace Artesania_Mayadb.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
        {
        }

        // 👇 Esta línea representa tu tabla "Usuarios" en la BD
        public DbSet<Usuario> Usuarios { get; set; }
    }
}
