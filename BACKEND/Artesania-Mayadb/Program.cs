using Artesania_Mayadb.Data;
using Microsoft.EntityFrameworkCore;
using Microsoft.OpenApi.Models;

var builder = WebApplication.CreateBuilder(args);

// ===============================
// 1️⃣ Configurar SQL Server
// ===============================
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnection")));

// ===============================
// 2️⃣ Configurar CORS para Angular
// ===============================
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAngular", policy =>
        policy.WithOrigins("http://localhost:4200")
              .AllowAnyHeader()
              .AllowAnyMethod());
});

// ===============================
// 3️⃣ Agregar controladores
// ===============================
builder.Services.AddControllers();

// ===============================
// 4️⃣ Swagger / OpenAPI
// ===============================
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen(c =>
{
    c.SwaggerDoc("v1", new OpenApiInfo
    {
        Title = "ArtesaniaMaya API",
        Version = "v1",
        Description = "API para gestión de usuarios y demás entidades"
    });
});

var app = builder.Build();

// ===============================
// 5️⃣ Middleware para desarrollo
// ===============================
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI(c => c.SwaggerEndpoint("/swagger/v1/swagger.json", "ArtesaniaMaya API v1"));
}

// ===============================
// 6️⃣ Habilitar CORS
// ===============================
app.UseCors("AllowAngular");

// ===============================
// 7️⃣ HTTPS y autorización
// ===============================
app.UseHttpsRedirection();
app.UseAuthorization();

// ===============================
// 8️⃣ Mapear controladores
// ===============================
app.MapControllers();

// ===============================
// 9️⃣ Ejecutar la aplicación
// ===============================
app.Run();
