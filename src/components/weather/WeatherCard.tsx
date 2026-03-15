"use client";

import { useState, useEffect, useCallback } from "react";
import { useWeather, City, fetchReverseGeocoding } from "@/hooks/useWeather";
import { Loader2, MapPin, Droplets, Wind, Eye, ChevronRight } from "lucide-react";
import { getWeatherDetails } from "@/lib/weather-utils";
import Link from "next/link";

// Import Modular MSN Components
import { NavStrip } from "./msn/NavStrip";
import { CurrentConditions } from "./msn/CurrentConditions";
import { ForecastRibbon } from "./msn/ForecastRibbon";
import { OverviewDetail } from "./msn/OverviewDetail";
import { DetailsGrid } from "./msn/DetailsGrid";
import { BottomAnalytics } from "./msn/BottomAnalytics";

import { HourlyTab, PrecipitationTab, WindTab, AirQualityTab, HumidityTab } from "./msn/TabContent";

// Live Weather Strip for the Dashboard page
export function WeatherStrip() {
  const [city, setCity] = useState<City | null>(null);

  useEffect(() => {
    const fallback = { id: 1261481, name: "New Delhi", latitude: 28.6139, longitude: 77.209, country: "IN" };
    if (!navigator.geolocation) { setCity(fallback); return; }
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          const data = await fetchReverseGeocoding(pos.coords.latitude, pos.coords.longitude);
          setCity({ id: Date.now(), name: data.city || data.locality || "Current Location", latitude: pos.coords.latitude, longitude: pos.coords.longitude, country: data.countryCode || "" });
        } catch { setCity({ id: Date.now(), name: "Current Location", latitude: pos.coords.latitude, longitude: pos.coords.longitude, country: "" }); }
      },
      () => setCity(fallback)
    );
  }, []);

  const { data: weather, isLoading } = useWeather(city?.latitude, city?.longitude);

  if (isLoading || !weather?.current) {
    return (
      <div className="w-full bg-[#1e293b]/60 backdrop-blur-md border border-white/5 rounded-2xl p-5 flex items-center gap-4">
        <Loader2 className="h-5 w-5 text-white/50 animate-spin" />
        <span className="text-sm text-white/50 font-medium">Loading weather…</span>
      </div>
    );
  }

  const current = weather.current;
  const wState = getWeatherDetails(current.weather_code, current.is_day);
  const WIcon = wState.icon;

  // Get next 5 hours for mini forecast
  const nowHour = new Date().getHours();
  const hourlyTemps = weather.hourly?.temperature_2m?.slice(nowHour, nowHour + 5) || [];
  const hourlyCodes = weather.hourly?.weather_code?.slice(nowHour, nowHour + 5) || [];

  return (
    <Link href="/weather" className="block group">
      <div className="w-full bg-[#1e293b]/60 backdrop-blur-md border border-white/5 rounded-2xl p-5 flex items-center gap-6 hover:bg-[#1e293b]/80 hover:border-white/10 transition-all cursor-pointer">
        
        {/* Icon + Temp */}
        <div className="flex items-center gap-4 shrink-0">
          <WIcon className={`h-10 w-10 ${wState.color} drop-shadow-lg`} />
          <div>
            <div className="flex items-baseline gap-1">
              <span className="text-3xl font-bold text-white tabular-nums">{Math.round(current.temperature_2m)}°</span>
              <span className="text-sm text-white/50">C</span>
            </div>
            <p className="text-xs text-white/60 font-medium">{wState.desc}</p>
          </div>
        </div>

        {/* Divider */}
        <div className="h-10 w-px bg-white/10 shrink-0" />

        {/* Location */}
        <div className="flex items-center gap-2 shrink-0">
          <MapPin className="h-3.5 w-3.5 text-white/40" />
          <span className="text-sm font-semibold text-white/80">{city?.name}</span>
        </div>

        {/* Divider */}
        <div className="h-10 w-px bg-white/10 shrink-0" />

        {/* Quick Stats */}
        <div className="flex items-center gap-5 text-xs text-white/60 font-medium shrink-0">
          <div className="flex items-center gap-1.5">
            <Wind className="h-3.5 w-3.5" />
            <span>{Math.round(current.wind_speed_10m)} km/h</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Droplets className="h-3.5 w-3.5" />
            <span>{current.relative_humidity_2m}%</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Eye className="h-3.5 w-3.5" />
            <span>Feels {Math.round(current.apparent_temperature)}°</span>
          </div>
        </div>

        {/* Divider */}
        <div className="h-10 w-px bg-white/10 shrink-0 hidden lg:block" />

        {/* Mini hourly forecast */}
        <div className="hidden lg:flex items-center gap-3 flex-1">
          {hourlyTemps.map((temp: number, i: number) => {
            const hState = getWeatherDetails(hourlyCodes[i], 1);
            const HIcon = hState.icon;
            return (
              <div key={i} className="flex flex-col items-center gap-1">
                <span className="text-[10px] text-white/40 font-semibold tabular-nums">{((nowHour + i) % 24)}:00</span>
                <HIcon className={`h-4 w-4 ${hState.color}`} />
                <span className="text-xs font-bold text-white/80 tabular-nums">{Math.round(temp)}°</span>
              </div>
            );
          })}
        </div>

        {/* Arrow */}
        <ChevronRight className="h-5 w-5 text-white/30 group-hover:text-white/60 transition-colors shrink-0 ml-auto" />
      </div>
    </Link>
  );
}

export function WeatherCard() {
  const [selectedCity, setSelectedCity] = useState<City | null>(null);
  const [activeTab, setActiveTab] = useState("overview");
  const [selectedDayIndex, setSelectedDayIndex] = useState(0);

  const { data: weather, isLoading, error } = useWeather(
    selectedCity?.latitude,
    selectedCity?.longitude
  );

  return (
    <div className="w-full h-full bg-[#0f172a] overflow-hidden flex flex-col font-sans select-none">
      
      {/* 1. Global Navigation Strip */}
      <NavStrip onCitySelect={setSelectedCity} selectedCity={selectedCity} />

      {/* Main Scrollable Content Area */}
      <div className="flex-1 overflow-y-auto w-full relative">
        {isLoading ? (
          <div className="absolute inset-0 flex items-center justify-center">
            <Loader2 className="h-8 w-8 text-white/50 animate-spin" />
          </div>
        ) : error ? (
          <div className="absolute inset-0 flex items-center justify-center flex-col gap-4 text-white p-8 text-center bg-red-500/10">
             <div className="h-12 w-12 rounded-full bg-red-500/20 flex items-center justify-center mb-2">!</div>
             <p className="font-semibold text-xl text-red-400">Atmospheric Data Unavailable</p>
             <p className="text-white/60 text-sm max-w-md">The meteorological sensors are currently offline. Please try selecting a different location or check your connection.</p>
          </div>
        ) : weather ? (
          <div className="w-full max-w-[1400px] mx-auto p-4 lg:p-6 space-y-6">
            
            {/* 2. Primary Conditions & Radar Split */}
            <CurrentConditions weather={weather} selectedCity={selectedCity} />

            {/* 3. Forecast Options & Interactive Ribbon */}
            <ForecastRibbon 
               weather={weather} 
               activeTab={activeTab} 
               setActiveTab={setActiveTab} 
               selectedDayIndex={selectedDayIndex}
               setSelectedDayIndex={setSelectedDayIndex}
            />

            {/* 4. Tab-Specific Content — All functional */}
            {activeTab === "overview" && (
              <OverviewDetail weather={weather} selectedDayIndex={selectedDayIndex} />
            )}
            {activeTab === "hourly" && (
              <HourlyTab weather={weather} selectedDayIndex={selectedDayIndex} />
            )}
            {activeTab === "precipitation" && (
              <PrecipitationTab weather={weather} selectedDayIndex={selectedDayIndex} />
            )}
            {activeTab === "wind" && (
              <WindTab weather={weather} selectedDayIndex={selectedDayIndex} />
            )}
            {activeTab === "air quality" && (
              <AirQualityTab weather={weather} />
            )}
            {activeTab === "humidity" && (
              <HumidityTab weather={weather} selectedDayIndex={selectedDayIndex} />
            )}

            {/* 5. 12-Card Detailed Metrics Grid */}
            <DetailsGrid weather={weather} />

            {/* 6. Long-term Maps & Analytics */}
            <BottomAnalytics weather={weather} />

          </div>
        ) : null}
      </div>

    </div>
  );
}
