"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { carsAPI } from "@/lib/api/client";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  CheckCircle,
  Truck,
  IndianRupee,
  Shield,
  Camera,
  ArrowRight,
} from "lucide-react";

export default function SellCarPage() {
  const { user } = useAuth();
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    brand: "",
    model: "",
    year: "",
    price: "",
    kmDriven: "",
    fuelType: "Petrol",
    transmission: "Manual",
    numberOfOwners: "1",
    registrationNumber: "",
    description: "",
    imageUrl: "",
    location: "",
  });

  const brands = [
    "Maruti Suzuki", "Hyundai", "Honda", "Toyota", "Tata",
    "Mahindra", "Kia", "Volkswagen", "MG", "Renault",
    "Nissan", "Skoda", "Ford", "Chevrolet", "Datsun",
  ];
  const fuelTypes = ["Petrol", "Diesel", "Electric", "CNG"];
  const transmissions = ["Manual", "Automatic", "CVT", "DCT"];
  const locations = [
    "Mumbai", "Delhi", "Bangalore", "Chennai", "Hyderabad",
    "Pune", "Ahmedabad", "Jaipur", "Kolkata", "Surat",
    "Lucknow", "Kanpur", "Nagpur", "Indore", "Thane",
  ];

  const handleChange = (key: string, value: string) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      router.push("/login");
      return;
    }
    setLoading(true);
    try {
      await carsAPI.create({
        ...formData,
        year: parseInt(formData.year) || 0,
        price: parseFloat(formData.price) || 0,
        kmDriven: parseInt(formData.kmDriven) || 0,
        numberOfOwners: parseInt(formData.numberOfOwners) || 1,
      });
      setStep(3);
    } catch {
      alert("Failed to list car. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const nextStep = () => {
    if (step < 3) setStep(step + 1);
  };

  const prevStep = () => {
    if (step > 1) setStep(step - 1);
  };

  if (success || step === 3) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-cars24-light">
        <Card className="w-full max-w-md text-center border-cars24-border shadow-cars24">
          <CardContent className="p-10">
            <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="h-8 w-8 text-emerald-600 mx-auto" />
            </div>
            <h2 className="text-2xl font-black text-cars24-text-dark mb-2">
              Car Listed Successfully!
            </h2>
            <p className="text-cars24-text-muted mb-6">
              Your car is now live on Cars24. Buyers will contact you shortly.
            </p>
            <div className="grid grid-cols-3 gap-4 mb-8">
              <div className="p-3 rounded-xl bg-cars24-light">
                <div className="text-xs text-cars24-text-muted uppercase tracking-wider mb-1">Listing ID</div>
                <div className="font-mono text-sm font-medium">CA-{Math.random().toString(36).substr(2, 8).toUpperCase()}</div>
              </div>
              <div className="p-3 rounded-xl bg-cars24-light">
                <div className="text-xs text-cars24-text-muted uppercase tracking-wider mb-1">Status</div>
                <div className="text-xs font-medium text-emerald-600">Active</div>
              </div>
              <div className="p-3 rounded-xl bg-cars24-light">
                <div className="text-xs text-cars24-text-muted uppercase tracking-wider mb-1">Expected Price</div>
                <div className="text-sm font-medium">₹{Number(formData.price || 0).toLocaleString("en-IN")}</div>
              </div>
            </div>
            <Button
              onClick={() => router.push("/dashboard")}
              className="w-full bg-cars24-blue text-white hover:bg-cars24-blue-dark"
            >
              Go to Dashboard <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const steps = [
    { number: 1, label: "Car Details", desc: "Tell us about your car" },
    { number: 2, label: "Pricing & Location", desc: "Set your price and location" },
    { number: 3, label: "Publish", desc: "Review and list your car" },
  ];

  return (
    <div className="min-h-screen bg-cars24-light">
      {/* Header */}
      <div className="bg-white border-b border-cars24-border">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-black text-cars24-text-dark mb-2">
                Sell Your Car
              </h1>
              <p className="text-cars24-text-muted">
                Get the best price with our transparent selling process
              </p>
            </div>
            <div className="flex gap-2">
              {steps.map((s, i) => (
                <div key={s.label} className="flex flex-col items-center gap-1">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                    step >= s.number ? "bg-cars24-blue text-white border-cars24-blue" : "bg-cars24-light text-cars24-text-muted border-cars24-border"
                  }`}>
                    {s.number}
                  </div>
                  <span className={`text-xs font-medium ${
                    step === s.number + 1 ? "text-cars24-text-dark" : "text-cars24-text-muted"
                  }`}>{s.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 max-w-2xl">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Step 1: Car Details */}
          {step === 1 && (
            <>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CarIcon className="h-5 w-5 text-cars24-blue" />
                    Car Details
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-5">
                  <div>
                    <Label>Car Title <span className="text-cars24-text-muted font-normal text-xs">(e.g., 2022 Maruti Suzuki Baleno)</span></Label>
                    <Input
                      placeholder="e.g., 2022 Maruti Suzuki Baleno"
                      value={formData.title}
                      onChange={(e) => handleChange("title", e.target.value)}
                      className="mt-1"
                      required
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <Label>Brand</Label>
                      <Select
                        value={formData.brand}
                        onValueChange={(v) => v && handleChange("brand", v)}
                      >
                        <SelectTrigger className="mt-1">
                          <SelectValue placeholder="Select Brand" />
                        </SelectTrigger>
                        <SelectContent>
                          {brands.map((b) => (
                            <SelectItem key={b} value={b}>{b}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label>Model</Label>
                      <Input
                        placeholder="e.g., Baleno"
                        value={formData.model}
                        onChange={(e) => handleChange("model", e.target.value)}
                        className="mt-1"
                        required
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <Label>Year</Label>
                      <Input
                        type="number"
                        placeholder="2022"
                        min="2000"
                        max="2025"
                        value={formData.year}
                        onChange={(e) => handleChange("year", e.target.value)}
                        className="mt-1"
                        required
                      />
                    </div>
                    <div>
                      <Label>KMs Driven</Label>
                      <Input
                        type="number"
                        placeholder="15000"
                        value={formData.kmDriven}
                        onChange={(e) => handleChange("kmDriven", e.target.value)}
                        className="mt-1"
                        required
                      />
                    </div>
                    <div>
                      <Label>Number of Owners</Label>
                      <Select
                        value={formData.numberOfOwners}
                        onValueChange={(v) => v && handleChange("numberOfOwners", v)}
                      >
                        <SelectTrigger className="mt-1">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="1">1</SelectItem>
                          <SelectItem value="2">2</SelectItem>
                          <SelectItem value="3">3</SelectItem>
                          <SelectItem value="4">4+</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <Label>Fuel Type</Label>
                      <Select
                        value={formData.fuelType}
                        onValueChange={(v) => v && handleChange("fuelType", v)}
                      >
                        <SelectTrigger className="mt-1">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {fuelTypes.map((f) => (
                            <SelectItem key={f} value={f}>{f}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label>Transmission</Label>
                      <Select
                        value={formData.transmission}
                        onValueChange={(v) => v && handleChange("transmission", v)}
                      >
                        <SelectTrigger className="mt-1">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {transmissions.map((t) => (
                            <SelectItem key={t} value={t}>{t}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div>
                    <Label>Registration Number</Label>
                    <Input
                      placeholder="e.g., MH02AB1234"
                      value={formData.registrationNumber}
                      onChange={(e) => handleChange("registrationNumber", e.target.value)}
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label>Description</Label>
                    <Textarea
                      placeholder="Tell us about your car's condition, features, and history..."
                      value={formData.description}
                      onChange={(e) => handleChange("description", e.target.value)}
                      className="mt-1"
                      rows={4}
                    />
                  </div>
                  <div>
                    <Label>Image URL (optional)</Label>
                    <Input
                      type="url"
                      placeholder="https://example.com/car-image.jpg"
                      value={formData.imageUrl}
                      onChange={(e) => handleChange("imageUrl", e.target.value)}
                      className="mt-1"
                    />
                  </div>
                </CardContent>
              </Card>
              <div className="flex justify-between items-center">
                <Button type="button" variant="outline" onClick={nextStep} disabled={loading}>
                  Skip for Now
                </Button>
                <Button
                  type="button"
                  onClick={nextStep}
                  disabled={loading || !formData.title || !formData.brand || !formData.model || !formData.year}
                  className="bg-cars24-blue text-white"
                >
                  Continue <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </div>
            </>
          )}

          {/* Step 2: Pricing & Location */}
          {step === 2 && (
            <>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <IndianRupee className="h-5 w-5 text-cars24-blue" />
                    Pricing & Location
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <Label>Expected Price (₹)</Label>
                      <Input
                        type="number"
                        placeholder="e.g., 850000"
                        value={formData.price}
                        onChange={(e) => handleChange("price", e.target.value)}
                        className="mt-1"
                        required
                      />
                    </div>
                    <div>
                      <Label>Location</Label>
                      <Select
                        value={formData.location}
                        onValueChange={(v) => v && handleChange("location", v)}
                      >
                        <SelectTrigger className="mt-1">
                          <SelectValue placeholder="Select Location" />
                        </SelectTrigger>
                        <SelectContent>
                          {locations.map((l) => (
                            <SelectItem key={l} value={l}>{l}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="bg-cars24-light p-4 rounded-xl border border-cars24-border">
                    <div className="flex items-center gap-3 mb-4">
                      <Shield className="h-5 w-5 text-emerald-500" />
                      <span className="font-medium text-cars24-text-dark">Free Car Valuation</span>
                    </div>
                    <p className="text-sm text-cars24-text-muted">
                      Our experts will inspect your car and help you set the right price based on market conditions.
                    </p>
                  </div>
                </CardContent>
              </Card>
              <div className="flex justify-between items-center">
                <Button type="button" variant="outline" onClick={prevStep} disabled={loading}>
                  <ArrowRight className="h-4 w-4 mr-2 rotate-180" />
                  Back
                </Button>
                <Button
                  type="button"
                  onClick={nextStep}
                  disabled={loading || !formData.price || !formData.location}
                  className="bg-cars24-blue text-white"
                >
                  Publish Listing <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </div>
            </>
          )}
        </form>
      </div>
    </div>
  );
}

function CarIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
      />
    </svg>
  );
}
