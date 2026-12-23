"use client";

import { useMemo, useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  MapPin,
  Fuel,
  Gauge,
  Calendar,
  Heart,
  TrendingUp,
  TrendingDown,
  Plus,
} from "lucide-react";
import { useLocation } from "@/hooks/useLocation";
import { useAuth } from "@/context/AuthContext";
import { calculateDynamicPrice } from "@/lib/pricing/rules";
import { wishlistAPI } from "@/lib/api/client";
import { getCarImage } from "@/lib/cars/images";

interface CarCardProps {
  car: {
    id: string;
    title: string;
    brand: string;
    model: string;
    year: number;
    price: number;
    kmDriven?: number;
    fuelType?: string;
    transmission?: string;
    imageUrl: string;
    location: string;
    isVerified?: boolean;
    numberOfOwners?: number;
    registrationNumber?: string;
    description?: string;
  };
}

export default function CarCard({ car }: CarCardProps) {
  const { location: userLocation } = useLocation();
  const { user } = useAuth();
  const price = Number(car.price) || 0;
  const imageUrl = getCarImage(car);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [toggling, setToggling] = useState(false);

  const dynamicPricing = useMemo(() => {
    const carType = `${car.brand} ${car.model} ${car.title}`;
    return calculateDynamicPrice(
      price,
      carType,
      car.fuelType || "",
      car.transmission || "",
      userLocation
    );
  }, [car, userLocation]);

  useEffect(() => {
    if (!user) return;
    wishlistAPI
      .check(car.id)
      .then((res) => setIsWishlisted(res.data.isInWishlist))
      .catch(() => {});
  }, [car.id, user]);

  const handleWishlistToggle = useCallback(
    async (e: React.MouseEvent) => {
      e.preventDefault();
      e.stopPropagation();
      if (!user) {
        window.location.href = "/login";
        return;
      }
      if (toggling) return;
      setToggling(true);
      try {
        const res = await wishlistAPI.toggle(car.id);
        setIsWishlisted(res.data.isInWishlist);
      } catch {
        // silent
      } finally {
        setToggling(false);
      }
    },
    [car.id, user, toggling]
  );

  const showPriceBadge = dynamicPricing.adjustment.category !== "neutral";
  const isUp = dynamicPricing.adjustment.category === "increase";
  const priceDisplay = dynamicPricing.recommendedPrice;

  return (
    <Link href={`/car/${car.id}`} className="block">
      <Card
        className="group cursor-pointer overflow-hidden hover:shadow-cars24-lg transition-all duration-300 hover:-translate-y-1 border border-cars24-border rounded-2xl"
      >
        <div className="relative h-60 overflow-hidden">
          <img
            src={imageUrl}
            alt={car.title}
            className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          {car.isVerified && (
            <div className="absolute top-4 left-4 z-10 flex items-center gap-1 bg-emerald-500 text-white px-2 py-1 rounded-full text-xs font-bold shadow-sm">
              <span className="w-2 h-2 bg-white rounded-full animate-pulse" />
              Verified
            </div>
          )}
          <button
            onClick={handleWishlistToggle}
            className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-sm hover:bg-white transition-colors"
          >
            <Heart
              className={`h-5 w-5 transition-colors ${
                isWishlisted
                  ? "text-red-500 fill-red-500"
                  : "text-gray-500 hover:text-red-500"
              }`}
            />
          </button>
          {showPriceBadge && (
            <div className={`absolute bottom-4 right-4 z-10 flex items-center gap-1 px-2 py-1 rounded-full text-xs font-bold backdrop-blur-sm ${
              isUp
                ? "bg-emerald-500/90 text-white"
                : "bg-red-500/90 text-white"
            }`}>
              {isUp ? (
                <TrendingUp className="h-3 w-3" />
              ) : (
                <TrendingDown className="h-3 w-3" />
              )}
              {isUp ? "+" : ""}
              {Math.abs(dynamicPricing.adjustment.percentage)}%
            </div>
          )}
        </div>
        <CardContent className="p-4">
          <div className="flex justify-between items-start mb-2">
            <h3 className="font-bold text-lg text-cars24-text-dark line-clamp-1 group-hover:text-cars24-blue transition-colors">
              {car.title}
            </h3>
            <span className="text-xs font-bold text-cars24-orange bg-orange-50 px-2 py-0.5 rounded">
              ₹{priceDisplay.toLocaleString("en-IN")}
            </span>
          </div>
          <div className="flex flex-wrap gap-2 text-xs text-cars24-text-muted mb-3">
            <span className="flex items-center gap-1">
              <Calendar className="h-3 w-3" />
              {car.year}
            </span>
            {car.kmDriven && (
              <span className="flex items-center gap-1">
                <Gauge className="h-3 w-3" />
                {car.kmDriven.toLocaleString()} km
              </span>
            )}
            {car.fuelType && (
              <span className="flex items-center gap-1">
                <Fuel className="h-3 w-3" />
                {car.fuelType}
              </span>
            )}
            {car.numberOfOwners && (
              <span className="flex items-center gap-1">
                <MapPin className="h-3 w-3" />
                {car.numberOfOwners} Owner{car.numberOfOwners > 1 ? "s" : ""}
              </span>
            )}
          </div>
          <p className="flex items-center gap-1 text-xs text-cars24-text-muted">
            <MapPin className="h-3 w-3" />
            {car.location}
          </p>
        </CardContent>
        <CardFooter className="p-4 pt-0 border-t border-cars24-border">
          <div className="flex items-center justify-between">
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-extrabold text-cars24-blue">
              ₹{price.toLocaleString("en-IN")}
              </span>
              {showPriceBadge && (
                <span className="text-xs text-muted-foreground line-through ml-1">
                  ₹{price.toLocaleString("en-IN")}
                </span>
              )}
            </div>
            <button
              className="w-10 h-10 rounded-full bg-cars24-light flex items-center justify-center hover:bg-cars24-blue hover:text-white transition-colors text-cars24-text-dark"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
              }}
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>
        </CardFooter>
      </Card>
    </Link>
  );
}
