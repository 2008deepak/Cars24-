"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter, useParams } from "next/navigation";
import { carsAPI, wishlistAPI } from "@/lib/api/client";
import { useAuth } from "@/context/AuthContext";
import { getCarImage } from "@/lib/cars/images";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  MapPin,
  Fuel,
  Gauge,
  Calendar,
  Users,
  User as UserIcon,
  Shield,
  Heart,
  Phone,
  Mail,
  ArrowLeft,
  CheckCircle,
  Truck,
  IndianRupee,
} from "lucide-react";

interface CarDetail {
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
  images: string[];
  location: string;
  isVerified: boolean;
  sellerId: string;
  sellerName: string;
  sellerPhone: string;
  sellerEmail: string;
  createdAt: string;
}

export default function CarDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { user } = useAuth();
  const [car, setCar] = useState<CarDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [isWishlisted, setIsWishlisted] = useState(false);

  useEffect(() => {
    const id = typeof params.id === "string" ? params.id : Array.isArray(params.id) ? params.id[0] : "";
    if (!id) return;
    carsAPI.getById(id).then((res) => {
      const data = res.data || {};
      const normalized: CarDetail = {
        id: String(data.id ?? data.Id ?? id),
        title: String(data.title ?? data.Title ?? "Car listing"),
        brand: String(data.brand ?? data.Brand ?? ""),
        model: String(data.model ?? data.Model ?? ""),
        year: Number(data.year ?? data.Year) || 0,
        price: Number(data.price ?? data.Price) || 0,
        kmDriven: Number(data.kmDriven ?? data.KmDriven) || 0,
        fuelType: String(data.fuelType ?? data.FuelType ?? ""),
        transmission: String(data.transmission ?? data.Transmission ?? ""),
        numberOfOwners: Number(data.numberOfOwners ?? data.NumberOfOwners) || 0,
        registrationNumber: String(data.registrationNumber ?? data.RegistrationNumber ?? "Not provided"),
        description: String(data.description ?? data.Description ?? ""),
        imageUrl: String(data.imageUrl ?? data.ImageUrl ?? ""),
        images: Array.isArray(data.images ?? data.Images) ? (data.images ?? data.Images) : [],
        location: String(data.location ?? data.Location ?? ""),
        isVerified: Boolean(data.isVerified ?? data.IsVerified),
        sellerId: String(data.sellerId ?? data.SellerId ?? ""),
        sellerName: String(data.sellerName ?? data.SellerName ?? "Cars24 seller"),
        sellerPhone: String(data.sellerPhone ?? data.SellerPhone ?? ""),
        sellerEmail: String(data.sellerEmail ?? data.SellerEmail ?? ""),
        createdAt: String(data.createdAt ?? data.CreatedAt ?? ""),
      };
      normalized.imageUrl = getCarImage(normalized);
      setCar(normalized);
      setLoading(false);
    }).catch(() => setLoading(false));

    if (user) {
      wishlistAPI.check(id).then((res) => {
        setIsWishlisted(res.data.isInWishlist);
      }).catch(() => {});
    }
  }, [params.id, user]);

  const handleWishlistToggle = async () => {
    if (!user) {
      router.push("/login");
      return;
    }
    try {
      const res = await wishlistAPI.toggle(car!.id);
      setIsWishlisted(res.data.isInWishlist);
    } catch {
      // silent
    }
  };

  const handleTestDrive = () => {
    if (!user) {
      router.push("/login");
      return;
    }
    router.push(`/buy?q=${car!.brand}`);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-cars24-blue border-r-transparent"></div>
      </div>
    );
  }

  if (!car) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-xl font-black text-cars24-text-dark mb-2">Car Not Found</h2>
          <p className="text-cars24-text-muted mb-4">The car you're looking for doesn't exist.</p>
          <Link href="/buy" className="text-sm font-medium text-cars24-blue hover:underline">
            Browse Cars <ArrowLeft className="h-4 w-4 ml-1" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cars24-light">
      {/* Navbar handled in layout */}

      {/* Hero Image */}
      <div className="relative h-[500px] lg:h-[600px] overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center" style={{
          backgroundImage: `url(${car.imageUrl})`,
        }} />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
        <div className="absolute inset-0 flex items-end justify-between p-6 lg:p-8">
          <div>
            {car.isVerified && (
              <div className="mb-4 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500 text-white text-xs font-bold shadow-lg">
                <CheckCircle className="h-3 w-3" />
                Verified Seller
              </div>
            )}
            <span className="text-lg font-black text-white">
              ₹{car.price.toLocaleString("en-IN")}
            </span>
          </div>
          <div className="flex gap-2">
            <button
              onClick={handleWishlistToggle}
              className="w-12 h-12 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-lg hover:bg-white transition-colors"
            >
              <Heart
                className={`h-5 w-5 transition-colors ${
                  isWishlisted ? "text-red-500 fill-red-500" : "text-gray-500 hover:text-red-500"
                }`}
              />
            </button>
            <Link href="/buy" className="w-12 h-12 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-lg hover:bg-white transition-colors">
              <ArrowLeft className="h-5 w-5 text-cars24-text-dark" />
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-8">
        {/* Badges & Actions */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div className="flex gap-2">
            <Badge variant="outline" className="border-cars24-border text-cars24-text-dark">
              {car.year} {car.fuelType}
            </Badge>
            <Badge variant="outline" className="border-cars24-border text-cars24-text-dark">
              {car.transmission}
            </Badge>
            <Badge variant="outline" className="border-cars24-border text-cars24-text-dark">
              {car.numberOfOwners} Owner{car.numberOfOwners > 1 ? "s" : ""}
            </Badge>
            <Badge variant="outline" className="border-cars24-border text-cars24-text-dark">
              {car.kmDriven.toLocaleString()} km
            </Badge>
          </div>
          <div className="flex gap-2">
            <Button
              onClick={handleTestDrive}
              className="bg-cars24-blue text-white px-8 py-3 text-lg font-bold shadow-cars24 hover:bg-cars24-blue-dark"
            >
              Book Test Drive
            </Button>
            <Button variant="outline" className="px-8 py-3 text-lg font-bold border-cars24-border text-cars24-text-dark hover:bg-cars24-light">
              Get Financing
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left: Images */}
          <div className="lg:col-span-1">
            <div className="h-64 rounded-2xl overflow-hidden border border-cars24-border shadow-sm">
              <img
                src={car.imageUrl}
                alt={car.title}
                className="w-full h-full object-cover"
              />
            </div>
            {car.images.length > 1 && (
              <div className="grid grid-cols-3 gap-2 mt-4">
                {car.images.slice(1, 6).map((img, i) => (
                  <img
                    key={i}
                    src={img}
                    alt={`Image ${i + 1}`}
                    className="w-full h-24 object-cover rounded-lg border border-cars24-border hover:border-cars24-blue cursor-pointer transition-colors"
                  />
                ))}
              </div>
            )}
            <div className="mt-6 flex items-center gap-2">
              <Shield className="h-5 w-5 text-emerald-500" />
              <span className="text-sm font-medium text-cars24-text-dark">
                {car.isVerified ? "Verified Listing" : "Unverified Listing"}
              </span>
            </div>
          </div>

          {/* Center: Details */}
          <div className="lg:col-span-2 space-y-6">
            <div>
              <h2 className="text-3xl font-black text-cars24-text-dark mb-2">
                {car.title}
              </h2>
              <div className="flex items-baseline gap-2 mb-6">
                <span className="text-4xl font-black text-cars24-blue">
                  ₹{car.price.toLocaleString("en-In")}
                </span>
                <span className="text-xl font-medium text-cars24-text-muted">
                  /month EMI available
                </span>
              </div>
              <p className="text-cars24-text-muted mb-6">
                {car.description}
              </p>

              {/* Specs Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <SpecItem icon={Calendar} label="Year" value={car.year} />
                <SpecItem icon={Gauge} label="KM Driven" value={car.kmDriven.toLocaleString() + " km"} />
                <SpecItem icon={Fuel} label="Fuel Type" value={car.fuelType} />
                <SpecItem icon={Shield} label="Transmission" value={car.transmission} />
              </div>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <SpecItem icon={Users} label="Owners" value={car.numberOfOwners} />
                <SpecItem icon={MapPin} label="Location" value={car.location} />
                <SpecItem icon={Shield} label="Reg. Number" value={car.registrationNumber} />
                <SpecItem icon={Truck} label="Status" value="Available" />
              </div>
            </div>

            {/* Seller Info */}
            <Card className="border-cars24-border shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <UserIcon className="h-5 w-5 text-cars24-blue" />
                  Seller Information
                </CardTitle>
              </CardHeader>
              <CardContent className="p-5">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-cars24-light flex items-center justify-center">
                    <UserIcon className="h-6 w-6 text-cars24-text-muted" />
                  </div>
                  <div className="flex-1">
                    <p className="font-bold text-cars24-text-dark">{car.sellerName}</p>
                    <p className="text-xs text-cars24-text-muted">{car.location}{car.sellerId ? ` • ${car.sellerId.slice(-4)}` : ""}</p>
                  </div>
                  <div className="flex gap-2">
                    <button className="p-2 rounded-full bg-cars24-light hover:bg-cars24-blue hover:text-white transition-colors text-cars24-text-dark">
                      <Phone className="h-4 w-4" />
                    </button>
                    <button className="p-2 rounded-full bg-cars24-light hover:bg-cars24-blue hover:text-white transition-colors text-cars24-text-dark">
                      <Mail className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* CTA Bottom */}
        <div className="mt-12 bg-cars24-blue rounded-2xl p-6 lg:p-8 shadow-cars24-lg">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div>
              <h3 className="text-xl font-black text-white mb-2">
                Ready to Buy This Car?
              </h3>
              <p className="text-blue-100">
                Contact the seller or book a test drive today.
              </p>
            </div>
            <div className="flex gap-4">
              <Button
                onClick={handleTestDrive}
                className="bg-cars24-orange text-white px-8 py-4 text-lg font-bold shadow-cars24 hover:bg-cars24-orange-dark"
              >
                Book Test Drive
              </Button>
              <Button variant="outline" className="border-white/20 text-white px-8 py-4 text-lg font-bold hover:bg-white/10">
                Get Financing Quote
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SpecItem({
  icon: Icon,
  label,
  value,
}: {
  icon: any;
  label: string;
  value: string | number;
}) {
  return (
    <div className="flex flex-col gap-1">
      <div className="flex items-center gap-1">
        <Icon className="h-3 w-3 text-cars24-text-muted" />
        <span className="text-[10px] font-medium text-cars24-text-muted uppercase tracking-wider">
          {label}
        </span>
      </div>
      <span className="text-sm font-bold text-cars24-text-dark">
        {value}
      </span>
    </div>
  );
}
