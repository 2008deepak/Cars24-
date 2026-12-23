using MongoDB.Driver;
using Cars24Api.Models;

namespace Cars24Api.Services;

public class MaintenanceService
{
    private readonly MongoDbContext _context;

    public MaintenanceService(MongoDbContext context)
    {
        _context = context;
    }

    public async Task<MaintenanceResponse> Calculate(MaintenanceRequest request, string? userId = null)
    {
        var brandData = GetBrandData();
        if (!brandData.TryGetValue(request.Brand, out var info))
            throw new Exception($"Brand '{request.Brand}' not supported.");

        // Base monthly cost calculation
        var ageMultiplier = 1 + (request.CarAge - 1) * 0.15;
        var kmMultiplier = 1 + request.Kilometers / 100000.0;
        var conditionMultiplier = request.CarAge > 5 && request.Kilometers > 60000 ? 1.4 : 1;

        var monthlyCost = (int)Math.Round(
            info.BaseCost *
            (decimal)info.ReliabilityFactor *
            (decimal)ageMultiplier *
            (decimal)kmMultiplier *
            (decimal)conditionMultiplier
        );
        var yearlyCost = monthlyCost * 12;

        // Risk level
        string riskLevel;
        if (request.CarAge <= 3 && request.Kilometers <= 30000)
            riskLevel = "low";
        else if (request.CarAge <= 5 && request.Kilometers <= 60000)
            riskLevel = "medium";
        else
            riskLevel = "high";

        // Summary
        var summary = riskLevel switch
        {
            "low" => "This car is in excellent condition with minimal maintenance expected.",
            "medium" => "This car is in good condition but will need regular maintenance attention.",
            _ => "This car is in the high-maintenance zone. Factor in higher upkeep costs."
        };

        // Alerts
        var alerts = new List<MaintenanceAlertResponse>();

        var nextServiceKm = Math.Ceiling(request.Kilometers / 10000.0) * 10000 + 10000;
        var kmToService = (int)(nextServiceKm - request.Kilometers);
        if (kmToService <= 2000)
            alerts.Add(new MaintenanceAlertResponse
            {
                Title = $"Next major service due in {kmToService.ToString("N0")} km",
                Description = "Schedule your service appointment soon to avoid potential issues.",
                Urgency = "warning"
            });
        else
            alerts.Add(new MaintenanceAlertResponse
            {
                Title = $"Next service in {kmToService.ToString("N0")} km",
                Description = $"Expected around {nextServiceKm.ToString("N0")} km odometer reading.",
                Urgency = "info"
            });

        var brakeLife = Math.Max(0, 60000 - request.Kilometers);
        if (brakeLife <= 5000)
            alerts.Add(new MaintenanceAlertResponse
            {
                Title = "Brake pads likely to need replacement soon",
                Description = $"Based on {request.Kilometers.ToString("N0")} km driven.",
                Urgency = "critical"
            });
        else if (brakeLife <= 15000)
            alerts.Add(new MaintenanceAlertResponse
            {
                Title = $"Brake pad replacement due in ~{Math.Round(brakeLife / 1000.0)}k km",
                Description = "Start budgeting for brake maintenance.",
                Urgency = "warning"
            });

        var tireLife = Math.Max(0, 50000 - request.Kilometers);
        if (tireLife <= 5000)
            alerts.Add(new MaintenanceAlertResponse
            {
                Title = "Tire replacement expected in the near future",
                Description = "Tires typically last 40,000-50,000 km.",
                Urgency = "critical"
            });
        else if (tireLife <= 10000)
            alerts.Add(new MaintenanceAlertResponse
            {
                Title = $"Tire replacement due in ~{Math.Round(tireLife / 1000.0)}k km",
                Description = "Start comparing tire options.",
                Urgency = "warning"
            });

        if (request.CarAge >= 3)
        {
            var batteryLife = Math.Max(0, 5 - request.CarAge);
            if (batteryLife <= 1)
                alerts.Add(new MaintenanceAlertResponse
                {
                    Title = "Battery replacement may be needed",
                    Description = $"Car battery typically lasts 3-5 years. Your car is {request.CarAge} years old.",
                    Urgency = request.CarAge >= 4 ? "critical" : "warning"
                });
        }

        alerts.Add(new MaintenanceAlertResponse
        {
            Title = "Regular oil change every 5,000-10,000 km",
            Description = "Current estimate: ₹800-₹1,500 per service depending on oil type.",
            Urgency = "info"
        });

        if (request.Kilometers > 50000)
            alerts.Add(new MaintenanceAlertResponse
            {
                Title = "Suspension check recommended",
                Description = "After 50,000 km, suspension components may need inspection.",
                Urgency = request.Kilometers > 80000 ? "warning" : "info"
            });

        if (request.CarAge >= 5)
            alerts.Add(new MaintenanceAlertResponse
            {
                Title = "Extended warranty recommended",
                Description = "Older cars benefit from extended warranty coverage.",
                Urgency = "info"
            });

        // Breakdown
        var breakdown = new List<MaintenanceBreakdownResponse>
        {
            new() { Name = "Routine Service (Oil, Filters)", Cost = (int)(monthlyCost * 0.3), Frequency = "Every 10,000 km" },
            new() { Name = "Brake Maintenance", Cost = (int)(monthlyCost * 0.15), Frequency = "Every 30,000-40,000 km" },
            new() { Name = "Tire Maintenance", Cost = (int)(monthlyCost * 0.2), Frequency = "Every 40,000-50,000 km" },
            new() { Name = "Battery & Electrical", Cost = (int)(monthlyCost * 0.1), Frequency = "Every 3-5 years" },
            new() { Name = "Suspension & Alignment", Cost = (int)(monthlyCost * 0.15), Frequency = "Every 20,000-30,000 km" },
            new() { Name = "Miscellaneous Repairs", Cost = (int)(monthlyCost * 0.1), Frequency = "As needed" },
        };

        var response = new MaintenanceResponse
        {
            MonthlyCost = monthlyCost,
            YearlyCost = yearlyCost,
            RiskLevel = riskLevel,
            Summary = summary,
            Breakdown = breakdown,
            Alerts = alerts
        };

        // Save to DB
        var estimate = new MaintenanceEstimate
        {
            Brand = request.Brand,
            Model = request.Model,
            CarAge = request.CarAge,
            Kilometers = request.Kilometers,
            MonthlyCost = monthlyCost,
            YearlyCost = yearlyCost,
            RiskLevel = riskLevel,
            Summary = summary,
            Breakdown = breakdown.Select(b => new MaintenanceBreakdown
            {
                Name = b.Name,
                Cost = b.Cost,
                Frequency = b.Frequency
            }).ToList(),
            Alerts = alerts.Select(a => new MaintenanceAlert
            {
                Title = a.Title,
                Description = a.Description,
                Urgency = a.Urgency
            }).ToList(),
            CalculatedBy = userId,
            CalculatedAt = DateTime.UtcNow
        };

        if (_context.IsMongoAvailable)
            await _context.MaintenanceEstimates.InsertOneAsync(estimate);
        else
        {
            estimate.Id = Guid.NewGuid().ToString("N").Substring(0, 24);
            _context.InMemoryMaintenanceEstimates.Add(estimate);
        }

        return response;
    }

    private static Dictionary<string, (decimal BaseCost, double ReliabilityFactor, string[] Models)> GetBrandData() => new(StringComparer.OrdinalIgnoreCase)
    {
        ["Maruti Suzuki"] = (2800m, 0.85, new[] { "Alto", "WagonR", "Swift", "Baleno", "Brezza", "Ertiga" }),
        ["Hyundai"] = (3200m, 0.90, new[] { "i10", "i20", "Venue", "Creta", "Verna", "Tucson" }),
        ["Honda"] = (3500m, 0.88, new[] { "Amaze", "City", "Elevate", "WR-V" }),
        ["Toyota"] = (3800m, 0.82, new[] { "Glanza", "Urban Cruiser", "Innova", "Fortuner", "Camry" }),
        ["Tata"] = (2600m, 0.92, new[] { "Tiago", "Tigor", "Nexon", "Harrier", "Safari" }),
        ["Mahindra"] = (3400m, 0.87, new[] { "KUV", "XUV300", "XUV700", "Thar", "Scorpio", "XUV400" }),
        ["Kia"] = (3100m, 0.89, new[] { "Sonet", "Seltos", "Carens", "EV6" }),
        ["Volkswagen"] = (4200m, 0.84, new[] { "Polo", "Vento", "Taigun", "Tiguan" }),
        ["Skoda"] = (4000m, 0.86, new[] { "Kushaq", "Slavia", "Kodiaq", "Superb" }),
        ["Renault"] = (2900m, 0.91, new[] { "Kwid", "Triber", "Kiger" }),
        ["Nissan"] = (3300m, 0.90, new[] { "Magnite", "Kicks" }),
        ["MG"] = (4500m, 0.83, new[] { "Hector", "Astor", "Gloster", "ZS EV" }),
    };
}
