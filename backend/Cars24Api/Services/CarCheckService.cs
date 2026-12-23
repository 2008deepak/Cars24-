using MongoDB.Driver;
using Cars24Api.Models;

namespace Cars24Api.Services;

public class CarCheckService
{
    private readonly MongoDbContext _context;

    public CarCheckService(MongoDbContext context)
    {
        _context = context;
    }

    public async Task<CarCheckResponse?> GetCheckByRegistration(string registrationNumber, string? userId = null)
    {
        CarCheck? check;
        if (_context.IsMongoAvailable)
        {
            check = await _context.CarChecks
                .Find(c => c.RegistrationNumber == registrationNumber.ToUpper())
                .SortByDescending(c => c.CheckedAt)
                .FirstOrDefaultAsync();
        }
        else
        {
            check = _context.InMemoryCarChecks
                .Where(c => c.RegistrationNumber == registrationNumber.ToUpper())
                .OrderByDescending(c => c.CheckedAt)
                .FirstOrDefault();
        }

        if (check == null) return null;

        return new CarCheckResponse
        {
            RegistrationNumber = check.RegistrationNumber,
            Make = check.Make,
            Model = check.Model,
            Year = check.Year,
            FuelType = check.FuelType,
            RegistrationDate = check.RegistrationDate,
            RegistrationAuthority = check.RegistrationAuthority,
            InsuranceValid = check.InsuranceValid,
            InsuranceUpto = check.InsuranceUpto,
            PucValid = check.PucValid,
            PucUpto = check.PucUpto,
            FitnessValid = check.FitnessValid,
            LoanStatus = check.LoanStatus,
            Stolen = check.Stolen,
            AccidentHistory = check.AccidentHistory,
            Owners = check.Owners,
            Color = check.Color,
            EngineNumber = check.EngineNumber,
            ChassisNumber = check.ChassisNumber,
            CheckedAt = check.CheckedAt
        };
    }

    public async Task<CarCheckResponse> SaveCheck(CarCheckRequest request, string? userId = null)
    {
        var reg = request.RegistrationNumber.ToUpper();

        // Generate deterministic mock data based on registration number
        var check = GenerateCarCheckData(reg, userId);

        if (_context.IsMongoAvailable)
        {
            await _context.CarChecks.InsertOneAsync(check);
        }
        else
        {
            check.Id = Guid.NewGuid().ToString("N").Substring(0, 24);
            _context.InMemoryCarChecks.Add(check);
        }

        return new CarCheckResponse
        {
            RegistrationNumber = check.RegistrationNumber,
            Make = check.Make,
            Model = check.Model,
            Year = check.Year,
            FuelType = check.FuelType,
            RegistrationDate = check.RegistrationDate,
            RegistrationAuthority = check.RegistrationAuthority,
            InsuranceValid = check.InsuranceValid,
            InsuranceUpto = check.InsuranceUpto,
            PucValid = check.PucValid,
            PucUpto = check.PucUpto,
            FitnessValid = check.FitnessValid,
            LoanStatus = check.LoanStatus,
            Stolen = check.Stolen,
            AccidentHistory = check.AccidentHistory,
            Owners = check.Owners,
            Color = check.Color,
            EngineNumber = check.EngineNumber,
            ChassisNumber = check.ChassisNumber,
            CheckedAt = check.CheckedAt
        };
    }

    private static CarCheck GenerateCarCheckData(string registrationNumber, string? userId)
    {
        // Deterministic data based on registration number hash
        var hash = registrationNumber.GetHashCode();
        var makes = new[] { "Maruti Suzuki", "Hyundai", "Honda", "Toyota", "Tata", "Mahindra", "Kia" };
        var models = new[] { "Baleno", "Swift", "i20", "City", "Nexon", "XUV500", "Seltos" };
        var fuelTypes = new[] { "Petrol", "Diesel", "Electric", "CNG" };
        var colors = new[] { "Pearl Arctic White", "Midnight Black", "Titanium Grey", "Blaze Red", "Aquila Blue" };
        var authorities = new[] { "RTO Mumbai Central", "RTO Delhi South", "RTO Bangalore East", "RTO Chennai North", "RTO Pune West" };

        var makeIdx = Math.Abs(hash) % makes.Length;
        var modelIdx = Math.Abs(hash + 1) % models.Length;
        var fuelIdx = Math.Abs(hash + 2) % fuelTypes.Length;
        var colorIdx = Math.Abs(hash + 3) % colors.Length;
        var authIdx = Math.Abs(hash + 4) % authorities.Length;

        var year = 2020 + (Math.Abs(hash + 5) % 5);
        var owners = 1 + (Math.Abs(hash + 6) % 3);
        var insuranceValid = (hash + 7) % 3 != 0;
        var pucValid = (hash + 8) % 4 != 0;
        var fitnessValid = (hash + 9) % 5 != 0;
        var stolen = (hash + 10) % 20 == 0; // 5% chance
        var accidentHistory = (hash + 11) % 10 == 0; // 10% chance

        return new CarCheck
        {
            RegistrationNumber = registrationNumber,
            Make = makes[makeIdx],
            Model = models[modelIdx],
            Year = year,
            FuelType = fuelTypes[fuelIdx],
            RegistrationDate = $"{year}-0{(hash % 9) + 1}-15",
            RegistrationAuthority = authorities[authIdx],
            InsuranceValid = insuranceValid,
            InsuranceUpto = $"{year + 3}-04-14",
            PucValid = pucValid,
            PucUpto = $"{year + 2}-01-20",
            FitnessValid = fitnessValid,
            LoanStatus = stolen ? "Loan Pending" : (accidentHistory ? "No Loan" : "No Loan"),
            Stolen = stolen,
            AccidentHistory = accidentHistory,
            Owners = owners,
            Color = colors[colorIdx],
            EngineNumber = $"{makes[makeIdx].Substring(0, Math.Min(4, makes[makeIdx].Length))}-XXXXXX",
            ChassisNumber = $"MA3FJEB1S{registrationNumber.Substring(Math.Max(0, registrationNumber.Length - 7))}",
            CheckedBy = userId,
            CheckedAt = DateTime.UtcNow
        };
    }
}
