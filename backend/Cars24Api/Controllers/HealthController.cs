using Microsoft.AspNetCore.Mvc;
using Cars24Api.Services;

namespace Cars24Api.Controllers;

[ApiController]
[Route("api/health")]
public class HealthController : ControllerBase
{
    private readonly MongoDbContext _context;

    public HealthController(MongoDbContext context) => _context = context;

    [HttpGet]
    public IActionResult Get() => Ok(new
    {
        status = "ok",
        persistence = _context.IsMongoAvailable ? "database" : "memory"
    });
}
