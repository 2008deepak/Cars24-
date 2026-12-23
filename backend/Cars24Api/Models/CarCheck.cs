using MongoDB.Bson;
using MongoDB.Bson.Serialization.Attributes;

namespace Cars24Api.Models;

public class CarCheck
{
    [BsonId]
    [BsonRepresentation(BsonType.ObjectId)]
    public string Id { get; set; } = string.Empty;

    [BsonElement("registrationNumber")]
    public string RegistrationNumber { get; set; } = string.Empty;

    [BsonElement("make")]
    public string Make { get; set; } = string.Empty;

    [BsonElement("model")]
    public string Model { get; set; } = string.Empty;

    [BsonElement("year")]
    public int Year { get; set; }

    [BsonElement("fuelType")]
    public string FuelType { get; set; } = string.Empty;

    [BsonElement("registrationDate")]
    public string RegistrationDate { get; set; } = string.Empty;

    [BsonElement("registrationAuthority")]
    public string RegistrationAuthority { get; set; } = string.Empty;

    [BsonElement("insuranceValid")]
    public bool InsuranceValid { get; set; }

    [BsonElement("insuranceUpto")]
    public string InsuranceUpto { get; set; } = string.Empty;

    [BsonElement("pucValid")]
    public bool PucValid { get; set; }

    [BsonElement("pucUpto")]
    public string PucUpto { get; set; } = string.Empty;

    [BsonElement("fitnessValid")]
    public bool FitnessValid { get; set; }

    [BsonElement("loanStatus")]
    public string LoanStatus { get; set; } = string.Empty;

    [BsonElement("stolen")]
    public bool Stolen { get; set; }

    [BsonElement("accidentHistory")]
    public bool AccidentHistory { get; set; }

    [BsonElement("owners")]
    public int Owners { get; set; }

    [BsonElement("color")]
    public string Color { get; set; } = string.Empty;

    [BsonElement("engineNumber")]
    public string EngineNumber { get; set; } = string.Empty;

    [BsonElement("chassisNumber")]
    public string ChassisNumber { get; set; } = string.Empty;

    [BsonElement("checkedAt")]
    public DateTime CheckedAt { get; set; } = DateTime.UtcNow;

    [BsonElement("checkedBy")]
    public string? CheckedBy { get; set; }
}

public class CarCheckRequest
{
    public string RegistrationNumber { get; set; } = string.Empty;
}

public class CarCheckResponse
{
    public string RegistrationNumber { get; set; } = string.Empty;
    public string Make { get; set; } = string.Empty;
    public string Model { get; set; } = string.Empty;
    public int Year { get; set; }
    public string FuelType { get; set; } = string.Empty;
    public string RegistrationDate { get; set; } = string.Empty;
    public string RegistrationAuthority { get; set; } = string.Empty;
    public bool InsuranceValid { get; set; }
    public string InsuranceUpto { get; set; } = string.Empty;
    public bool PucValid { get; set; }
    public string PucUpto { get; set; } = string.Empty;
    public bool FitnessValid { get; set; }
    public string LoanStatus { get; set; } = string.Empty;
    public bool Stolen { get; set; }
    public bool AccidentHistory { get; set; }
    public int Owners { get; set; }
    public string Color { get; set; } = string.Empty;
    public string EngineNumber { get; set; } = string.Empty;
    public string ChassisNumber { get; set; } = string.Empty;
    public DateTime CheckedAt { get; set; }
}
