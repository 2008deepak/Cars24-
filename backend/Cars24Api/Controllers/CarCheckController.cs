using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Cars24Api.Models;
using Cars24Api.Services;

namespace Cars24Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class CarCheckController : ControllerBase
{
    private readonly CarCheckService _carCheckService;

    public CarCheckController(CarCheckService carCheckService)
    {
        _carCheckService = carCheckService;
    }

    [HttpGet("{registrationNumber}")]
    public async Task<ActionResult<CarCheckResponse>> CheckVehicle(string registrationNumber)
    {
        var result = await _carCheckService.GetCheckByRegistration(registrationNumber);
        if (result == null)
        {
            // Generate and save new check data
            var request = new CarCheckRequest { RegistrationNumber = registrationNumber };
            var userId = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
            result = await _carCheckService.SaveCheck(request, userId);
        }
        return Ok(result);
    }

    [HttpPost]
    [Authorize]
    public async Task<ActionResult<CarCheckResponse>> SaveCheck([FromBody] CarCheckRequest request)
    {
        var userId = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
        var result = await _carCheckService.SaveCheck(request, userId);
        return Ok(result);
    }
}
