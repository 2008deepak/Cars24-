using Microsoft.AspNetCore.Mvc;
using Cars24Api.Models;
using Cars24Api.Services;

namespace Cars24Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ChallanController : ControllerBase
{
    private readonly ChallanService _challanService;

    public ChallanController(ChallanService challanService)
    {
        _challanService = challanService;
    }

    [HttpGet("{vehicleNumber}")]
    public async Task<ActionResult<List<ChallanResponse>>> GetChallans(string vehicleNumber)
    {
        var result = await _challanService.GetChallansByVehicle(vehicleNumber);
        return Ok(result);
    }
}
