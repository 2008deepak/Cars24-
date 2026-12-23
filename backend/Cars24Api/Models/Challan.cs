using MongoDB.Bson;
using MongoDB.Bson.Serialization.Attributes;

namespace Cars24Api.Models;

public class Challan
{
    [BsonId]
    [BsonRepresentation(BsonType.ObjectId)]
    public string Id { get; set; } = string.Empty;

    [BsonElement("challanNumber")]
    public string ChallanNumber { get; set; } = string.Empty;

    [BsonElement("vehicleNumber")]
    public string VehicleNumber { get; set; } = string.Empty;

    [BsonElement("date")]
    public string Date { get; set; } = string.Empty;

    [BsonElement("place")]
    public string Place { get; set; } = string.Empty;

    [BsonElement("violation")]
    public string Violation { get; set; } = string.Empty;

    [BsonElement("amount")]
    public decimal Amount { get; set; }

    [BsonElement("status")]
    public string Status { get; set; } = "Pending"; // Pending, Paid

    [BsonElement("state")]
    public string State { get; set; } = string.Empty;

    [BsonElement("checkedAt")]
    public DateTime CheckedAt { get; set; } = DateTime.UtcNow;
}

public class ChallanRequest
{
    public string VehicleNumber { get; set; } = string.Empty;
}

public class ChallanResponse
{
    public string ChallanNumber { get; set; } = string.Empty;
    public string Date { get; set; } = string.Empty;
    public string Place { get; set; } = string.Empty;
    public string Violation { get; set; } = string.Empty;
    public decimal Amount { get; set; }
    public string Status { get; set; } = string.Empty;
    public string State { get; set; } = string.Empty;
}
