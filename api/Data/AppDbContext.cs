using Microsoft.EntityFrameworkCore;

namespace GeneratedApi.Data;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
    {
    }

    // No tables in scope.
}
