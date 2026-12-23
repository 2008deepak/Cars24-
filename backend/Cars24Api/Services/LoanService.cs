using MongoDB.Driver;
using Cars24Api.Models;

namespace Cars24Api.Services;

public class LoanService
{
    private readonly MongoDbContext _context;

    public LoanService(MongoDbContext context)
    {
        _context = context;
    }

    public async Task<LoanResponse> Calculate(LoanRequest request, string? userId = null)
    {
        var principal = request.CarPrice - request.DownPayment;
        if (principal <= 0)
            throw new Exception("Loan amount must be greater than zero.");

        var rate = request.InterestRate / 100 / 12;
        var months = request.LoanTenureYears * 12;

        if (rate <= 0 || months <= 0)
            throw new Exception("Invalid interest rate or tenure.");

        var emi = (principal * (decimal)rate * (decimal)Math.Pow(1 + (double)rate, months)) /
                  ((decimal)Math.Pow(1 + (double)rate, months) - 1);

        var totalAmount = emi * months;
        var totalInterest = totalAmount - principal;

        var response = new LoanResponse
        {
            CarPrice = request.CarPrice,
            DownPayment = request.DownPayment,
            Principal = principal,
            InterestRate = request.InterestRate,
            LoanTenureYears = request.LoanTenureYears,
            Emi = emi,
            TotalAmount = totalAmount,
            TotalInterest = totalInterest
        };

        // Save to DB
        var calc = new LoanCalculation
        {
            CarPrice = request.CarPrice,
            DownPayment = request.DownPayment,
            LoanTenureYears = request.LoanTenureYears,
            InterestRate = request.InterestRate,
            Principal = principal,
            Emi = emi,
            TotalAmount = totalAmount,
            TotalInterest = totalInterest,
            CalculatedBy = userId,
            CalculatedAt = DateTime.UtcNow
        };

        if (_context.IsMongoAvailable)
            await _context.LoanCalculations.InsertOneAsync(calc);
        else
        {
            calc.Id = Guid.NewGuid().ToString("N").Substring(0, 24);
            _context.InMemoryLoanCalculations.Add(calc);
        }

        return response;
    }
}
