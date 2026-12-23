"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { carsAPI } from "@/lib/api/client";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  MapPin,
  Fuel,
  Gauge,
  Calendar,
  Users,
  X,
  ArrowLeft,
  Shield,
  TrendingUp,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";

interface Car {
  id: string;
  title: string;
  brand: string;
  model: string;
  year: number;
  price: number;
  kmDriven: number;
  fuelType: string;
  transmission: string;
  numberOfOwners: number;
  registrationNumber: string;
  description: string;
  imageUrl: string;
  location: string;
  isVerified: boolean;
}

export default function ComparePage() {
  const { user } = useAuth();
  const [allCars, setAllCars] = useState<Car[]>([]);
  const [selectedCars, setSelectedCars] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    carsAPI.search({ pageSize: 100 }).then((res) => {
      setAllCars(res.data.cars || []);
      setLoading(false);
    });
  }, []);

  const filteredCars = allCars.filter(
    (car) =>
      !selectedCars.includes(car.id) &&
      car.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const compareCars = allCars.filter((c) => selectedCars.includes(c.id));

  const canAdd = selectedCars.length < 3;

  const addCar = (id: string) => {
    if (selectedCars.length < 3 && !selectedCars.includes(id)) {
      setSelectedCars([...selectedCars, id]);
    }
  };

  const removeCar = (id: string) => {
    setSelectedCars(selectedCars.filter((cid) => cid !== id));
  };

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-cars24-blue border-r-transparent"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cars24-light">
      {/* Header */}
      <div className="bg-white border-b border-cars24-border">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-black text-cars24-text-dark mb-2">
                Compare Cars
              </h1>
              <p className="text-cars24-text-muted">
                Compare up to 3 cars side by side to make the right decision
              </p>
            </div>
            {selectedCars.length > 0 && (
              <Button
                onClick={() => {
                  setSelectedCars([]);
                  setSearchQuery("");
                }}
                className="flex items-center gap-2 text-sm font-medium text-cars24-text-muted hover:text-red-600"
              >
                <X className="h-4 w-4" /> Clear All
              </Button>
            )}
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Selection Panel */}
        {selectedCars.length < 3 && (
          <Card className="mb-8 border-cars24-border shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="h-5 w-5 text-cars24-blue" />
                Select Cars to Compare ({selectedCars.length}/3)
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="p-4 border-b border-cars24-border">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search for a car to compare..."
                    value={searchQuery}
                    onChange={handleSearch}
                    className="w-full pl-10 pr-4 py-2.5 border border-cars24-border rounded-lg focus:ring-2 focus:ring-cars24-blue focus:border-transparent outline-none text-sm"
                  />
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-cars24-text-muted" />
                </div>
              </div>
              <div className="p-4">
                {filteredCars.length === 0 ? (
                  <div className="text-center py-8 text-cars24-text-muted">
                    <p>No cars found matching your search.</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {filteredCars.slice(0, 6).map((car) => (
                      <div
                        key={car.id}
                        onClick={() => addCar(car.id)}
                        className="flex items-center gap-3 p-3 rounded-xl border border-cars24-border hover:border-cars24-blue hover:bg-blue-50 cursor-pointer transition-colors"
                      >
                        <img
                          src={car.imageUrl}
                          alt={car.title}
                          className="w-16 h-16 object-cover rounded-lg"
                        />
                        <div className="flex-1">
                          <h4 className="font-bold text-sm text-cars24-text-dark line-clamp-1">
                            {car.title}
                          </h4>
                          <p className="text-xs text-cars24-text-muted">
                            {car.year} • {car.kmDriven.toLocaleString()} km • {car.fuelType}
                          </p>
                        </div>
                        <Badge className="bg-cars24-light text-cars24-text-dark text-xs">
                          + Compare
                        </Badge>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Comparison Table */}
        {compareCars.length > 0 && (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-white border-b-2 border-cars24-blue">
                  <th className="text-left p-4 font-black text-cars24-text-dark sticky top-0 z-10 bg-white">
                    Feature
                  </th>
                  {compareCars.map((car) => (
                    <th
                      key={car.id}
                      className="text-center p-4 font-black text-cars24-text-dark bg-white border-l border-cars24-border sticky top-0 z-10"
                    >
                      <div className="flex flex-col items-center gap-2">
                        <button
                          onClick={() => removeCar(car.id)}
                          className="text-cars24-text-muted hover:text-red-600 transition-colors"
                        >
                          <X className="h-4 w-4" />
                        </button>
                        <img
                          src={car.imageUrl}
                          alt={car.title}
                          className="w-16 h-16 object-cover rounded-xl shadow-sm"
                        />
                        <h4 className="font-bold text-sm line-clamp-1 text-cars24-text-dark">
                          {car.title}
                        </h4>
                        <span className="text-lg font-black text-cars24-blue">
                          ₹{car.price.toLocaleString("en-IN")}
                        </span>
                        {car.isVerified && (
                          <Badge className="bg-emerald-500 text-white text-xs">Verified</Badge>
                        )}
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <ComparisonRow
                  label="Year"
                  icon={Calendar}
                  values={compareCars.map((c) => c.year.toString())}
                />
                <ComparisonRow
                  label="Kilometers Driven"
                  icon={Gauge}
                  values={compareCars.map((c) => c.kmDriven.toLocaleString() + " km")}
                />
                <ComparisonRow
                  label="Fuel Type"
                  icon={Fuel}
                  values={compareCars.map((c) => c.fuelType)}
                />
                <ComparisonRow
                  label="Transmission"
                  icon={Shield}
                  values={compareCars.map((c) => c.transmission)}
                />
                <ComparisonRow
                  label="Number of Owners"
                  icon={Users}
                  values={compareCars.map(
                    (c) => c.numberOfOwners + " Owner" + (c.numberOfOwners > 1 ? "s" : "")
                  )}
                />
                <ComparisonRow
                  label="Location"
                  icon={MapPin}
                  values={compareCars.map((c) => c.location)}
                />
                <ComparisonRow
                  label="Registration Number"
                  icon={Shield}
                  values={compareCars.map((c) => c.registrationNumber)}
                />
                <ComparisonRow
                  label="Description"
                  icon={Shield}
                  values={compareCars.map((c) => c.description)}
                  textClass="text-left max-w-none whitespace-normal text-sm"
                />
              </tbody>
            </table>
          </div>
        )}

        {/* Empty State */}
        {compareCars.length === 0 && selectedCars.length === 0 && (
          <div className="text-center py-20">
            <Shield className="h-16 w-16 mx-auto mb-4 text-cars24-text-muted opacity-30" />
            <h3 className="text-xl font-bold text-cars24-text-dark mb-2">
              Start Comparing
            </h3>
            <p className="text-cars24-text-muted mb-6 max-w-sm mx-auto">
              Select up to 3 cars from the panel above to compare their features, prices, and specifications side by side.
            </p>
            <Link
              href="/buy"
              className="text-sm font-medium text-cars24-blue hover:underline"
            >
              Browse Cars <ArrowLeft className="h-4 w-4 ml-1" />
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

function ComparisonRow({
  label,
  icon: Icon,
  values,
  textClass = "text-center",
}: {
  label: string;
  icon: any;
  values: string[];
  textClass?: string;
}) {
  const isBest = values.length > 1 && label === "Price";

  return (
    <tr className="bg-white border-b border-cars24-border hover:bg-cars24-light/50 transition-colors">
      <td className="p-4 font-medium text-cars24-text-dark flex items-center gap-2">
        <Icon className="h-4 w-4 text-cars24-text-muted" />
        {label}
      </td>
      {values.map((value, i) => (
        <td
          key={i}
          className={`${textClass} p-4 font-medium text-cars24-text-muted ${
            isBest ? "bg-emerald-50" : ""
          } border-l border-cars24-border`}
        >
          {value}
        </td>
      ))}
    </tr>
  );
}

