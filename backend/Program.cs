using Microsoft.EntityFrameworkCore;
using Microsoft.OpenApi.Models;
using GeneratedApi.Data;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen(c =>
{
    c.SwaggerDoc("v1", new OpenApiInfo
    {
        Title = "GeneratedApi API",
        Version = "v1",
        Description = "Auto-generated REST API migrated from a Lovable/Supabase app by Exodus.",
        Contact = new OpenApiContact { Name = "Exodus", Url = new Uri("https://github.com/WealthyMinds-AI/Xodus") },
    });
});

// --- Database (EF Core / Npgsql) ---
var connectionString = builder.Configuration.GetConnectionString("Default")
    ?? "Host=localhost;Port=5432;Database=app;Username=postgres;Password=postgres";
builder.Services.AddDbContext<AppDbContext>(options => options.UseNpgsql(connectionString));

// --- CORS (frontend origins) ---
var allowedOrigins = builder.Configuration.GetSection("AllowedOrigins").Get<string[]>()
    ?? new[] { "http://localhost:5173", "http://localhost:3000" };
builder.Services.AddCors(options => options.AddDefaultPolicy(policy =>
    policy.WithOrigins(allowedOrigins).AllowAnyHeader().AllowAnyMethod().AllowCredentials()));

var app = builder.Build();

// To apply EF Core migrations at startup (development only), uncomment:
// using (var scope = app.Services.CreateScope())
// {
//     var db = scope.ServiceProvider.GetRequiredService<AppDbContext>();
//     await db.Database.MigrateAsync();
// }

// Swagger is served in all environments for this POC so the migrated API is
// self-documenting out of the box. For production, gate it behind
// IsDevelopment() or an auth policy.
app.UseSwagger();
app.UseSwaggerUI(c =>
{
    c.SwaggerEndpoint("/swagger/v1/swagger.json", "GeneratedApi API v1");
    c.DocumentTitle = "GeneratedApi API — Swagger";
});

app.UseCors();
app.UseAuthorization();
app.MapControllers();
app.MapGet("/health", () => Results.Ok(new { status = "ok" }));

app.Run();
