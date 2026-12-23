"use client";

import { Suspense, useState, useEffect, useCallback, useMemo } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import dynamic from "next/dynamic";
import { carsAPI } from "@/lib/api/client";
import { useLocation } from "@/hooks/useLocation";
import {
  searchAndRank,
  type Car,
  type SearchFilters,
} from "@/lib/search/engine";
import { CITIES, SERVICE_CENTERS, getServiceCentersForCity, type CityLocation } from "@/lib/location/cities";
import AdvancedSearchBar from "@/components/search/AdvancedSearchBar";
import AdvancedFilters from "@/components/search/AdvancedFilters";
import LocationFilter from "@/components/search/LocationFilter";
import CarCard from "@/components/CarCard";
import MapLegend from "@/components/map/MapLegend";
import ServiceCentersList from "@/components/map/ServiceCentersList";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  MapPin,
  LayoutGrid,
  Map,
  SlidersHorizontal,
  Building2,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const InteractiveMap = dynamic(() => import("@/components/map/InteractiveMap"), {
  ssr: false,
  loading: () => (
    <div className="flex items-center justify-center bg-gray-100 rounded-xl" style={{ height: "500px" }}>
      <div className="text-center text-muted-foreground">
        <MapPin className="h-8 w-8 mx-auto mb-2 animate-pulse" />
        <p className="text-sm">Loading map...</p>
      </div>
    </div>
  ),
});

interface CarResult {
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
}

export default function BuyCarPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-600 border-r-transparent mx-auto mb-4"></div>
            <p className="text-lg font-medium text-cars24-text-dark">Loading marketplace...</p>
          </div>
        </div>
      }
    >
      <BuyCarContent />
    </Suspense>
  );
}

function BuyCarContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { location: detectedLocation } = useLocation();
  const [allCars, setAllCars] = useState<Car[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState(
    searchParams.get("q") || searchParams.get("search") || searchParams.get("brand") || ""
  );
  const [currentPage, setCurrentPage] = useState(1);
  const [viewMode, setViewMode] = useState<"grid" | "map">("grid");
  const [selectedCity, setSelectedCity] = useState<CityLocation | null>(null);
  const [showServiceCenters, setShowServiceCenters] = useState(true);
  const pageSize = 12;

  const [filters, setFilters] = useState<SearchFilters>({
    fuelType: "",
    transmission: "",
    minYear: "",
    maxYear: "",
    minPrice: "",
    maxPrice: "",
    minMileage: "",
    maxMileage: "",
    location: "",
    sortBy: "relevance",
  });

  // Auto-select detected city
  useEffect(() => {
    const requestedCity = searchParams.get("city");
    if (requestedCity) {
      const city = CITIES.find((c) => c.name.toLowerCase() === requestedCity.toLowerCase());
      if (city) {
        setSelectedCity(city);
        return;
      }
    }
    if (detectedLocation && !selectedCity) {
      const city = CITIES.find(
        (c) => c.name.toLowerCase() === detectedLocation.city.toLowerCase()
      );
      if (city) setSelectedCity(city);
    }
  }, [detectedLocation, searchParams, selectedCity]);

  // Fetch all cars
  useEffect(() => {
    const fetchAllCars = async () => {
      setLoading(true);
      try {
        const res = await carsAPI.search({ pageSize: 100 });
        setAllCars(res.data.cars || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchAllCars();
  }, []);

  // Geo-fence
  const cityFilteredCars = useMemo(() => {
    if (!selectedCity) return allCars;
    return allCars.filter((car) => {
      const carCity = car.location?.split(",")[0]?.trim().toLowerCase();
      return carCity === selectedCity.name.toLowerCase();
    });
  }, [allCars, selectedCity]);

  // Search + rank + paginate
  const { results, totalCount, totalPages } = useMemo(() => {
    const scored = searchAndRank(cityFilteredCars, searchQuery, filters);
    const total = scored.length;
    const pages = Math.ceil(total / pageSize);
    const start = (currentPage - 1) * pageSize;
    const paged = scored.slice(start, start + pageSize);
    return { results: paged, totalCount: total, totalPages: pages };
  }, [cityFilteredCars, searchQuery, filters, currentPage]);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, filters, selectedCity]);

  const handleFilterChange = useCallback((partial: Partial<SearchFilters>) => {
    setFilters((prev) => ({ ...prev, ...partial }));
  }, []);

  const handleClearFilters = useCallback(() => {
    setFilters({
      fuelType: "",
      transmission: "",
      minYear: "",
      maxYear: "",
      minPrice: "",
      maxPrice: "",
      minMileage: "",
      maxMileage: "",
      location: "",
      sortBy: "relevance",
    });
  }, []);

  const mapCenter = useMemo(() => {
    if (selectedCity) return { lat: selectedCity.lat, lng: selectedCity.lng };
    if (detectedLocation) return { lat: detectedLocation.latitude, lng: detectedLocation.longitude };
    return { lat: 20.5937, lng: 78.9629 };
  }, [selectedCity, detectedLocation]);

  const mapListings = useMemo(() => {
    return results.map((car, index) => ({
      id: car.id,
      title: car.title,
      price: car.price,
      lat: mapCenter.lat + ((index % 5) - 2) * 0.03,
      lng: mapCenter.lng + (Math.floor(index / 5) - 2) * 0.03,
      fuelType: car.fuelType,
      transmission: car.transmission,
      year: car.year,
      imageUrl: car.imageUrl,
    }));
  }, [results, mapCenter]);

  const nearbyServiceCenters = useMemo(() => {
    if (!selectedCity) return SERVICE_CENTERS.slice(0, 6);
    return getServiceCentersForCity(selectedCity.name);
  }, [selectedCity]);

  const cityResultsBadge = selectedCity ? (
    <Badge variant="outline" className="bg-orange-50 text-orange-700 border-orange-200 text-xs flex items-center gap-1">
      <MapPin className="h-3 w-3" />
      Showing results in {selectedCity.name}
    </Badge>
  ) : null;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-cars24-border">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-6">
          <div className="text-center mb-8">
            <h1 className="text-3xl sm:text-4xl font-black text-cars24-text-dark mb-2">
              Buy Used Cars
            </h1>
            <p className="text-cars24-text-muted">
              Find your perfect pre-owned car with smart search and instant results
            </p>
          </div>

          {/* Location + Search Row */}
          <div className="max-w-3xl mx-auto space-y-4">
            <LocationFilter
              selectedCity={selectedCity}
              onCityChange={setSelectedCity}
              detectedCity={detectedLocation?.city}
            />
            <div className="flex items-center gap-2">
              <AdvancedSearchBar
                cars={cityFilteredCars}
                value={searchQuery}
                onChange={setSearchQuery}
                onSearch={setSearchQuery}
                placeholder={`Search by brand, model...${selectedCity ? ` in ${selectedCity.name}` : ""}`}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-8">
        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-4 flex-wrap">
            <AdvancedFilters
              filters={filters}
              onChange={handleFilterChange}
              onClear={handleClearFilters}
              resultCount={totalCount}
            />
            {cityResultsBadge}
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-cars24-text-muted hidden sm:block">
              {totalCount} cars found
            </span>
            <Button
              variant={viewMode === "grid" ? "default" : "outline"}
              size="sm"
              className="gap-1.5 rounded-lg"
              onClick={() => setViewMode("grid")}
            >
              <LayoutGrid className="h-4 w-4" />
              Grid
            </Button>
            <Button
              variant={viewMode === "map" ? "default" : "outline"}
              size="sm"
              className="gap-1.5 rounded-lg"
              onClick={() => setViewMode("map")}
            >
              <Map className="h-4 w-4" />
              Map
            </Button>
          </div>
        </div>

        {/* Results */}
        {loading ? (
          <div className="text-center py-20 text-cars24-text-muted">
            <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-cars24-blue border-r-transparent mb-4"></div>
            <p className="text-lg">Loading cars...</p>
          </div>
        ) : results.length === 0 ? (
          <Card className="py-20 text-center border-cars24-border">
            <CardContent>
              <MapPin className="h-12 w-12 mx-auto mb-4 text-cars24-text-muted" />
              <h3 className="text-lg font-bold text-cars24-text-dark mb-2">No cars found</h3>
              <p className="text-cars24-text-muted mb-6">
                {selectedCity
                  ? `No results in ${selectedCity.name}. Try expanding to all cities or adjusting filters.`
                  : searchQuery
                  ? `No results for "${searchQuery}". Try different keywords or clear filters.`
                  : "Try adjusting your filters"}
              </p>
              <Button onClick={handleClearFilters} className="bg-cars24-blue text-white">
                Clear All Filters
              </Button>
            </CardContent>
          </Card>
        ) : viewMode === "map" ? (
          <div className="space-y-6">
            <MapLegend />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <InteractiveMap
                  center={mapCenter}
                  zoom={selectedCity ? 12 : 5}
                  listings={mapListings}
                  serviceCenters={showServiceCenters ? nearbyServiceCenters : []}
                  onListingClick={(id) => router.push(`/car/${id}`)}
                  height="600px"
                />
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-sm flex items-center gap-2 text-cars24-text-dark">
                    <Building2 className="h-4 w-4 text-cars24-blue" />
                    Nearby Service Centers
                  </h3>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-7 text-xs border-cars24-border"
                    onClick={() => setShowServiceCenters(!showServiceCenters)}
                  >
                    {showServiceCenters ? "Hide" : "Show"}
                  </Button>
                </div>
                {showServiceCenters && (
                  <ServiceCentersList centers={nearbyServiceCenters} compact />
                )}
              </div>
            </div>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {results.map((car) => (
                <CarCard key={car.id} car={car} />
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex justify-center items-center gap-2 mt-10">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                  className="border-cars24-border text-cars24-text-muted"
                >
                  <ChevronLeft className="h-4 w-4 mr-2" />
                  Previous
                </Button>
                {Array.from({ length: Math.min(totalPages, 7) }, (_, i) => {
                  let page: number;
                  if (totalPages <= 7) {
                    page = i + 1;
                  } else if (currentPage <= 4) {
                    page = i + 1;
                  } else if (currentPage >= totalPages - 3) {
                    page = totalPages - 6 + i;
                  } else {
                    page = currentPage - 3 + i;
                  }
                  return (
                    <Button
                      key={page}
                      variant={page === currentPage ? "default" : "outline"}
                      size="sm"
                      onClick={() => setCurrentPage(page)}
                      className={`w-10 h-10 rounded-lg ${
                        page === currentPage
                          ? "bg-cars24-blue text-white border-cars24-blue"
                          : "bg-white text-cars24-text-muted border-cars24-border hover:bg-cars24-light"
                      }`}
                    >
                      {page}
                    </Button>
                  );
                })}
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() =>
                    setCurrentPage((p) => Math.min(totalPages, p + 1))
                  }
                  disabled={currentPage === totalPages}
                  className="border-cars24-border text-cars24-text-muted"
                >
                  Next <ChevronRight className="h-4 w-4 ml-2" />
                </Button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
