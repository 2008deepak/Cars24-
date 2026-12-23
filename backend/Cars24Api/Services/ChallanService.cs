using MongoDB.Driver;
using Cars24Api.Models;

namespace Cars24Api.Services;

public class ChallanService
{
    private readonly MongoDbContext _context;

    public ChallanService(MongoDbContext context)
    {
        _context = context;
    }

    public async Task<List<ChallanResponse>> GetChallansByVehicle(string vehicleNumber)
    {
        var vnum = vehicleNumber.ToUpper();
        List<Challan> challans;
        if (_context.IsMongoAvailable)
        {
            challans = await _context.Challans
                .Find(c => c.VehicleNumber == vnum)
                .SortByDescending(c => c.CheckedAt)
                .ToListAsync();
        }
        else
        {
            challans = _context.InMemoryChallans
                .Where(c => c.VehicleNumber == vnum)
                .OrderByDescending(c => c.CheckedAt)
                .ToList();
        }

        if (challans.Any())
        {
            return challans.Select(MapToResponse).ToList();
        }

        // Generate deterministic mock data
        var generated = GenerateChallanData(vnum);
        foreach (var c in generated)
        {
            if (_context.IsMongoAvailable)
                await _context.Challans.InsertOneAsync(c);
            else
            {
                c.Id = Guid.NewGuid().ToString("N").Substring(0, 24);
                _context.InMemoryChallans.Add(c);
            }
        }
        return generated.Select(MapToResponse).ToList();
    }

    private static List<Challan> GenerateChallanData(string vehicleNumber)
    {
        var hash = vehicleNumber.GetHashCode();
        var count = Math.Abs(hash) % 3; // 0-2 challans
        var result = new List<Challan>();

        var places = new[] { "Andheri East, Mumbai", "Bandra West, Mumbai", "Connaught Place, Delhi", "MG Road, Bangalore", "T Nagar, Chennai" };
        var violations = new[] { "Over-speeding", "Signal Jump", "No Helmet", "Parking Violation", "Wrong Side Driving" };
        var amounts = new[] { 2000m, 1000m, 500m, 1500m, 3000m };
        var states = new[] { "Maharashtra", "Delhi", "Karnataka", "Tamil Nadu" };
        var statuses = new[] { "Pending", "Paid" };

        for (int i = 0; i < count; i++)
        {
            var idx = Math.Abs(hash + i * 7) % places.Length;
            result.Add(new Challan
            {
                ChallanNumber = $"{vehicleNumber}2024{hash.ToString("X").Substring(0, Math.Min(6, Math.Abs(hash).ToString().Length))}{i:D3}",
                VehicleNumber = vehicleNumber,
                Date = $"2024-0{(hash + i) % 9 + 1}-{(i * 5 + 10):D2}",
                Place = places[idx],
                Violation = violations[(hash + i * 3) % violations.Length],
                Amount = amounts[(hash + i * 2) % amounts.Length],
                Status = statuses[(hash + i) % statuses.Length],
                State = states[(hash + i * 4) % states.Length],
                CheckedAt = DateTime.UtcNow.AddDays(-i * 30)
            });
        }

        return result;
    }

    private static ChallanResponse MapToResponse(Challan c) => new()
    {
        ChallanNumber = c.ChallanNumber,
        Date = c.Date,
        Place = c.Place,
        Violation = c.Violation,
        Amount = c.Amount,
        Status = c.Status,
        State = c.State
    };
}
