"use client";

import { useState, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Wrench,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Gauge,
  Calendar,
  CircleDollarSign,
  Car,
  Shield,
  Clock,
  Cog,
  CircleAlert,
} from "lucide-react";
import { maintenanceAPI } from "@/lib/api/client";

interface MaintenanceResult {
  monthlyCost: number;
  yearlyCost: number;
  riskLevel: "low" | "medium" | "high";
  alerts: Alert[];
  breakdown: BreakdownItem[];
  summary: string;
}

interface Alert {
  icon: any;
  title: string;
  description: string;
  urgency: "info" | "warning" | "critical";
}

interface BreakdownItem {
  name: string;
  cost: number;
  frequency: string;
}

const brandData: Record<
  string,
  { models: string[] }
> = {
  "Maruti Suzuki": { models: ["Alto", "WagonR", "Swift", "Baleno", "Brezza", "Ertiga"] },
  Hyundai: { models: ["i10", "i20", "Venue", "Creta", "Verna", "Tucson"] },
  Honda: { models: ["Amaze", "City", "Elevate", "WR-V"] },
  Toyota: { models: ["Glanza", "Urban Cruiser", "Innova", "Fortuner", "Camry"] },
  Tata: { models: ["Tiago", "Tigor", "Nexon", "Harrier", "Safari"] },
  Mahindra: { models: ["KUV", "XUV300", "XUV700", "Thar", "Scorpio", "XUV400"] },
  Kia: { models: ["Sonet", "Seltos", "Carens", "EV6"] },
  Volkswagen: { models: ["Polo", "Vento", "Taigun", "Tiguan"] },
  Skoda: { models: ["Kushaq", "Slavia", "Kodiaq", "Superb"] },
  Renault: { models: ["Kwid", "Triber", "Kiger"] },
  Nissan: { models: ["Magnite", "Kicks"] },
  MG: { models: ["Hector", "Astor", "Gloster", "ZS EV"] },
};

export default function MaintenancePage() {
  const [brand, setBrand] = useState("");
  const [model, setModel] = useState("");
  const [carAge, setCarAge] = useState(3);
  const [kilometers, setKilometers] = useState(30000);
  const [showResults, setShowResults] = useState(false);
  const [result, setResult] = useState<MaintenanceResult | null>(null);
  const [calculating, setCalculating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleCalculate = useCallback(async () => {
    if (!brand) return;
    setCalculating(true);
    setError(null);
    setShowResults(true);

    try {
      const res = await maintenanceAPI.calculate({
        brand,
        model,
        carAge,
        kilometers,
      });
      setResult(res.data);
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to calculate maintenance estimate.");
      setResult(null);
    } finally {
      setCalculating(false);
    }
  }, [brand, model, carAge, kilometers]);

  const handleReset = () => {
    setBrand("");
    setModel("");
    setCarAge(3);
    setKilometers(30000);
    setShowResults(false);
    setResult(null);
    setError(null);
  };

  const urgencyIcon = (urgency: string) => {
    switch (urgency) {
      case "critical": return <XCircle className="h-5 w-5 text-red-500 shrink-0 mt-0.5" />;
      case "warning": return <AlertTriangle className="h-5 w-5 text-amber-500 shrink-0 mt-0.5" />;
      default: return <Clock className="h-5 w-5 text-blue-500 shrink-0 mt-0.5" />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {error && (
        <div className="container mx-auto px-4 py-4">
          <Card className="border-red-200 bg-red-50">
            <CardContent className="p-4 flex items-start gap-3">
              <AlertTriangle className="h-5 w-5 text-red-500 shrink-0 mt-0.5" />
              <p className="text-sm text-red-800">{error}</p>
            </CardContent>
          </Card>
        </div>
      )}
      {/* Hero */}
      <section className="bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <Badge className="mb-4 bg-blue-600">Budget Planning Tool</Badge>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
            Maintenance Cost <span className="text-blue-400">Estimator</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Predict future vehicle upkeep expenses and plan your budget
            realistically before buying a used car.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12 max-w-5xl">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 lg:gap-8">
          {/* Form */}
          <div className="lg:col-span-2">
            <Card className="lg:sticky lg:top-24">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Car className="h-5 w-5 text-blue-600" />
                  Vehicle Details
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Brand */}
                <div>
                  <Label className="text-sm font-medium">Brand</Label>
                  <Select
                    value={brand}
                    onValueChange={(v) => {
                      if (v) {
                        setBrand(v);
                        setModel("");
                        setShowResults(false);
                        setResult(null);
                        setError(null);
                      }
                    }}
                  >
                    <SelectTrigger className="mt-1">
                      <SelectValue placeholder="Select brand" />
                    </SelectTrigger>
                    <SelectContent>
                      {Object.keys(brandData).map((b) => (
                        <SelectItem key={b} value={b}>
                          {b}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Model */}
                {brand && (
                  <div>
                    <Label className="text-sm font-medium">Model</Label>
                    <Select value={model} onValueChange={(v) => v && setModel(v)}>
                      <SelectTrigger className="mt-1">
                        <SelectValue placeholder="Select model" />
                      </SelectTrigger>
                      <SelectContent>
                        {brandData[brand]?.models.map((m) => (
                          <SelectItem key={m} value={m}>
                            {m}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                )}

                {/* Car Age Slider */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <Label className="text-sm font-medium">Car Age</Label>
                    <span className="text-sm font-bold text-blue-600">
                      {carAge} {carAge === 1 ? "year" : "years"}
                    </span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="15"
                    value={carAge}
                    onChange={(e) => {
                      setCarAge(parseInt(e.target.value));
                      setShowResults(false);
                      setResult(null);
                    }}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                  />
                  <div className="flex justify-between text-xs text-muted-foreground mt-1">
                    <span>1 yr</span>
                    <span>15 yrs</span>
                  </div>
                </div>

                {/* Kilometers Slider */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <Label className="text-sm font-medium">Kilometers Driven</Label>
                    <span className="text-sm font-bold text-blue-600">
                      {kilometers.toLocaleString()} km
                    </span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="200000"
                    step="5000"
                    value={kilometers}
                    onChange={(e) => {
                      setKilometers(parseInt(e.target.value));
                      setShowResults(false);
                      setResult(null);
                    }}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                  />
                  <div className="flex justify-between text-xs text-muted-foreground mt-1">
                    <span>0 km</span>
                    <span>2,00,000 km</span>
                  </div>
                </div>

                <Separator />

                <Button
                  variant="outline"
                  className="w-full"
                  onClick={handleReset}
                >
                  Reset
                </Button>
                <Button
                  onClick={handleCalculate}
                  className="w-full bg-blue-600 hover:bg-blue-700"
                  disabled={calculating || !brand}
                >
                  {calculating ? "Calculating..." : "Calculate Estimate"}
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Results */}
          <div className="lg:col-span-3">
            {!showResults || (!result && !error) ? (
              <Card className="h-full flex items-center justify-center py-20">
                <div className="text-center text-muted-foreground">
                  <Wrench className="h-16 w-16 mx-auto mb-4 opacity-30" />
                  <h3 className="text-lg font-bold mb-2">
                    Select vehicle details
                  </h3>
                  <p className="text-sm">
                    Choose a brand and adjust the sliders to see maintenance
                    cost estimates
                  </p>
                </div>
              </Card>
            ) : (
              <div className="space-y-6">
                {/* Risk Tag + Cost */}
                <Card>
                  <CardContent className="p-6">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">
                          Estimated Monthly Maintenance
                        </p>
                        <p className="text-4xl font-extrabold text-gray-900">
                          ₹{result?.monthlyCost?.toLocaleString("en-In") || "--"}
                          <span className="text-base font-normal text-muted-foreground ml-2">
                            /month
                          </span>
                        </p>
                        <p className="text-sm text-muted-foreground mt-1">
                          ₹{result?.yearlyCost?.toLocaleString("en-IN") || "--"} per year
                          estimate
                        </p>
                      </div>
                      <div className="flex flex-col items-end gap-2">
                        <Badge
                          className={`text-base px-4 py-1.5 ${
                            result?.riskLevel === "low"
                              ? "bg-emerald-100 text-emerald-700 hover:bg-emerald-100"
                              : result?.riskLevel === "medium"
                              ? "bg-amber-100 text-amber-700 hover:bg-amber-100"
                              : "bg-red-100 text-red-700 hover:bg-red-100"
                          }`}
                        >
                          {result?.riskLevel === "low" && (
                            <CheckCircle className="h-4 w-4 mr-1" />
                          )}
                          {result?.riskLevel === "medium" && (
                            <AlertTriangle className="h-4 w-4 mr-1" />
                          )}
                          {result?.riskLevel === "high" && (
                            <XCircle className="h-4 w-4 mr-1" />
                          )}
                          {result?.riskLevel === "low"
                            ? "Low Maintenance Expected"
                            : result?.riskLevel === "medium"
                            ? "Moderate Maintenance Expected"
                            : "High Maintenance Expected"}
                        </Badge>
                        {brand && (
                          <span className="text-sm text-muted-foreground">
                            {brand} {model || ""} • {carAge} yrs •{" "}
                            {kilometers.toLocaleString()} km
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="p-3 bg-gray-50 rounded-lg">
                      <p className="text-sm text-gray-600">{result?.summary || ""}</p>
                    </div>
                  </CardContent>
                </Card>

                {/* Alerts */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <AlertTriangle className="h-5 w-5 text-amber-500" />
                      Maintenance Alerts & Insights
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {result?.alerts.map((alert, i) => (
                        <div
                          key={i}
                          className={`flex items-start gap-3 p-3 rounded-lg border ${
                            alert.urgency === "critical"
                              ? "bg-red-50 border-red-200"
                              : alert.urgency === "warning"
                              ? "bg-amber-50 border-amber-200"
                              : "bg-blue-50 border-blue-200"
                          }`}
                        >
                          {urgencyIcon(alert.urgency)}
                          <div>
                            <p className="font-medium text-sm">{alert.title}</p>
                            <p className="text-xs text-muted-foreground">
                              {alert.description}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Cost Breakdown */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <CircleDollarSign className="h-5 w-5 text-blue-600" />
                      Cost Breakdown
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {result?.breakdown.map((item, i) => (
                        <div key={i}>
                          <div className="flex justify-between items-center mb-1">
                            <span className="text-sm font-medium">
                              {item.name}
                            </span>
                            <span className="text-sm font-bold">
                              ~₹{item.cost.toLocaleString("en-IN")}/mo
                            </span>
                          </div>
                          <div className="w-full bg-gray-100 rounded-full h-2">
                            <div
                              className="bg-blue-500 h-2 rounded-full transition-all"
                              style={{
                                width: `${Math.min(100, (item.cost / (result?.monthlyCost || 1)) * 100 * 2)}%`,
                              }}
                            />
                          </div>
                          <p className="text-xs text-muted-foreground mt-0.5">
                            {item.frequency}
                          </p>
                        </div>
                      ))}

                      <Separator className="my-4" />

                      <div className="flex justify-between items-center">
                        <span className="font-bold">Total Monthly Estimate</span>
                        <span className="text-xl font-extrabold text-blue-600">
                          ₹{result?.monthlyCost?.toLocaleString("en-IN") || "--"}
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Tips */}
                <Card className="bg-blue-50 border-blue-200">
                  <CardContent className="p-5">
                    <h3 className="font-bold text-blue-900 mb-2">
                      💡 Money-Saving Tips
                    </h3>
                    <ul className="text-sm text-blue-800 space-y-1.5">
                      <li>• Get regular servicing from authorized centers to maintain warranty</li>
                      <li>• Compare prices for tires and batteries across brands</li>
                      <li>• Keep emergency fund of ₹{Math.round(((result?.monthlyCost || 0) * 3)).toLocaleString("en-IN")} for unexpected repairs</li>
                      <li>• Consider annual maintenance contracts for predictable costs</li>
                    </ul>
                  </CardContent>
                </Card>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
