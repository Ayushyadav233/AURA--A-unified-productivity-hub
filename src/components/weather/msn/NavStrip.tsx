import { useState, useCallback, useEffect } from "react";
import { Search, MapPin, Loader2, Navigation } from "lucide-react";
import { useCitySearch, City, fetchReverseGeocoding } from "@/hooks/useWeather";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

interface NavStripProps {
  onCitySelect: (city: City) => void;
  selectedCity: City | null;
}

export function NavStrip({ onCitySelect, selectedCity }: NavStripProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedTerm, setDebouncedTerm] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedTerm(searchTerm), 500);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  const { data: cities, isLoading: isCitiesLoading } = useCitySearch(debouncedTerm);

  const handleLocationDetection = useCallback(() => {
    // Default fallback city
    const fallback = { id: 1261481, name: "New Delhi", latitude: 28.6139, longitude: 77.209, country: "IN" };

    if (!navigator.geolocation) {
      onCitySelect(fallback);
      return;
    }
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        try {
          const data = await fetchReverseGeocoding(latitude, longitude);
          onCitySelect({
            id: Date.now(),
            name: data.city || data.locality || "Current Location",
            latitude,
            longitude,
            country: data.countryCode || ""
          });
        } catch (error) {
          console.error("Reverse geocoding failed, using coordinates directly", error);
          // Fallback: use raw coords with generic name
          onCitySelect({ id: Date.now(), name: "Current Location", latitude, longitude, country: "" });
        }
      },
      (error) => {
        console.error("Geolocation denied, using default city", error);
        onCitySelect(fallback);
      }
    );
  }, [onCitySelect]);

  useEffect(() => {
    if (!selectedCity) {
      handleLocationDetection();
    }
  }, [selectedCity, handleLocationDetection]);

  return (
    <div className="w-full h-14 bg-[#1e293b]/80 backdrop-blur-md border-b border-white/5 flex items-center px-4 gap-4 sticky top-0 z-50">
      
      {/* Search Input */}
      <div className="relative w-64">
        <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
          <Search className="h-4 w-4 text-white/50" />
        </div>
        <Input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search for location"
          className="h-9 w-full bg-[#0f172a] border-white/10 text-sm text-white placeholder:text-white/50 pl-9 rounded-md focus-visible:ring-1 focus-visible:ring-blue-500 transition-all font-medium"
        />
        {/* Dropdown Results */}
        {searchTerm && (
          <div className="absolute top-11 left-0 w-full bg-[#1e293b] border border-white/10 rounded-lg shadow-2xl overflow-hidden animate-in fade-in slide-in-from-top-2">
            {isCitiesLoading ? (
              <div className="p-4 flex items-center justify-center text-white/50 text-sm gap-2">
                <Loader2 className="h-4 w-4 animate-spin" /> Searching...
              </div>
            ) : cities && cities.length > 0 ? (
              <ul className="max-h-64 overflow-y-auto">
                {cities.map((city) => (
                  <li key={city.id}>
                    <button
                      onClick={() => {
                        onCitySelect(city);
                        setSearchTerm("");
                      }}
                      className="w-full text-left px-4 py-3 hover:bg-white/5 flex items-center justify-between text-sm transition-colors border-b border-white/5 last:border-0"
                    >
                      <div>
                        <span className="font-bold text-white block">{city.name}</span>
                        {city.admin1 && <span className="text-white/50 text-xs">{city.admin1}, {city.country}</span>}
                      </div>
                      <MapPin className="h-4 w-4 text-white/30" />
                    </button>
                  </li>
                ))}
              </ul>
            ) : debouncedTerm.length >= 2 ? (
              <div className="p-4 text-center text-white/50 text-sm">No locations found.</div>
            ) : null}
          </div>
        )}
      </div>

      {/* Location Chips */}
      <div className="flex-1 flex flex-row items-center gap-2 overflow-x-auto scrollbar-hide">
         {[
           { name: "Shimla", temp: "19°", icon: "🌤", active: false },
           { name: selectedCity?.name || "Narkanda", temp: "18°", icon: "🌥", active: true },
           { name: "Birg...", temp: "21°", icon: "☁️", alert: 2, active: false },
           { name: "Vaishno D...", temp: "28°", icon: "☀️", active: false },
           { name: "Nathatop", temp: "22°", icon: "☀️", active: false }
         ].map((chip, i) => (
           <button 
             key={i} 
             className={cn(
               "flex items-center gap-2 px-3 py-1.5 rounded-md text-sm whitespace-nowrap transition-colors border",
               chip.active ? "bg-white/10 border-white/10 text-white font-semibold" : "bg-transparent border-transparent text-white/70 hover:bg-white/5 hover:text-white"
             )}
           >
              {chip.active && <Navigation className="h-3.5 w-3.5 mr-1" />}
              <span>{chip.name}</span>
              <span className="opacity-80">{chip.icon}</span>
              <span className="font-medium tabular-nums">{chip.temp}</span>
              {chip.alert && (
                <span className="bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-sm ml-1 flex items-center justify-center tabular-nums leading-none">
                  {chip.alert} <span className="text-[8px] ml-0.5 border-l border-white/30 pl-0.5">!</span>
                </span>
              )}
           </button>
         ))}
      </div>
      
    </div>
  );
}
