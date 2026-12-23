using MongoDB.Bson;
using MongoDB.Bson.Serialization.Attributes;

namespace Cars24Api.Models;

public class LoanCalculation
{
    [BsonId]
    [BsonRepresentation(BsonType.ObjectId)]
    public string Id { get; set; } = string.Empty;

    [BsonElement("carPrice")]
    public decimal CarPrice { get; set; }

    [BsonElement("downPayment")]
    public decimal DownPayment { get; set; }

    [BsonElement("loanTenureYears")]
    public int LoanTenureYears { get; set; }

    [BsonElement("interestRate")]
    public decimal InterestRate { get; set; }

    [BsonElement("emi")]
    public decimal Emi { get; set; }

    [BsonElement("totalAmount")]
    public decimal TotalAmount { get; set; }

    [BsonElement("totalInterest")]
    public decimal TotalInterest { get; set; }

    [BsonElement("principal")]
    public decimal Principal { get; set; }

    [BsonElement("calculatedAt")]
    public DateTime CalculatedAt { get; set; } = DateTime.UtcNow;

    [BsonElement("calculatedBy")]
    public string? CalculatedBy { get; set; }
}

public class LoanRequest
{
    public decimal CarPrice { get; set; }
    public decimal DownPayment { get; set; }
    public int LoanTenureYears { get; set; }
    public decimal InterestRate { get; set; }
}

public class LoanResponse
{
    public decimal Emi { get; set; }
    public decimal TotalAmount { get; set; }
    public decimal TotalInterest { get; set; }
    public decimal Principal { get; set; }
    public decimal CarPrice { get; set; }
    public decimal DownPayment { get; set; }
    public int LoanTenureYears { get; set; }
    public decimal InterestRate { get; set; }
}
