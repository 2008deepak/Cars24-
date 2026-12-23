using MongoDB.Bson;
using MongoDB.Bson.Serialization.Attributes;

namespace Cars24Api.Models;

public class MaintenanceEstimate
{
    [BsonId]
    [BsonRepresentation(BsonType.ObjectId)]
    public string Id { get; set; } = string.Empty;

    [BsonElement("brand")]
    public string Brand { get; set; } = string.Empty;

    [BsonElement("model")]
    public string Model { get; set; } = string.Empty;

    [BsonElement("carAge")]
    public int CarAge { get; set; }

    [BsonElement("kilometers")]
    public int Kilometers { get; set; }

    [BsonElement("monthlyCost")]
    public int MonthlyCost { get; set; }

    [BsonElement("yearlyCost")]
    public int YearlyCost { get; set; }

    [BsonElement("riskLevel")]
    public string RiskLevel { get; set; } = string.Empty; // low, medium, high

    [BsonElement("summary")]
    public string Summary { get; set; } = string.Empty;

    [BsonElement("breakdown")]
    public List<MaintenanceBreakdown> Breakdown { get; set; } = new();

    [BsonElement("alerts")]
    public List<MaintenanceAlert> Alerts { get; set; } = new();

    [BsonElement("calculatedAt")]
    public DateTime CalculatedAt { get; set; } = DateTime.UtcNow;

    [BsonElement("calculatedBy")]
    public string? CalculatedBy { get; set; }
}

public class MaintenanceBreakdown
{
    [BsonElement("name")]
    public string Name { get; set; } = string.Empty;

    [BsonElement("cost")]
    public int Cost { get; set; }

    [BsonElement("frequency")]
    public string Frequency { get; set; } = string.Empty;
}

public class MaintenanceAlert
{
    [BsonElement("title")]
    public string Title { get; set; } = string.Empty;

    [BsonElement("description")]
    public string Description { get; set; } = string.Empty;

    [BsonElement("urgency")]
    public string Urgency { get; set; } = string.Empty; // info, warning, critical
}

public class MaintenanceRequest
{
    public string Brand { get; set; } = string.Empty;
    public string Model { get; set; } = string.Empty;
    public int CarAge { get; set; }
    public int Kilometers { get; set; }
}

public class MaintenanceResponse
{
    public int MonthlyCost { get; set; }
    public int YearlyCost { get; set; }
    public string RiskLevel { get; set; } = string.Empty;
    public string Summary { get; set; } = string.Empty;
    public List<MaintenanceBreakdownResponse> Breakdown { get; set; } = new();
    public List<MaintenanceAlertResponse> Alerts { get; set; } = new();
}

public class MaintenanceBreakdownResponse
{
    public string Name { get; set; } = string.Empty;
    public int Cost { get; set; }
    public string Frequency { get; set; } = string.Empty;
}

public class MaintenanceAlertResponse
{
    public string Title { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
    public string Urgency { get; set; } = string.Empty;
}
