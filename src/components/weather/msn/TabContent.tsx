"use client";

import { cn } from "@/lib/utils";
import { getWeatherDetails, formatTime } from "@/lib/weather-utils";
import {
  CloudRain,
  Wind,
  Droplets,
  Thermometer,
  Sun,
  Moon,
  Cloud,
  Eye,
  Gauge,
  Navigation,
  ChevronRight,
} from "lucide-react";

// ============ HOURLY TAB ============
export function HourlyTab({ weather, selectedDayIndex }: { weather: any; selectedDayIndex: number }) {
  if (!weather?.hourly) return null;
  const start = selectedDayIndex * 24;
  const times = weather.hourly.time?.slice(start, start + 24) || [];
  const temps = weather.hourly.temperature_2m?.slice(start, start + 24) || [];
  const codes = weather.hourly.weather_code?.slice(start, start + 24) || [];
  const precips = weather.hourly.precipitation_probability?.slice(start, start + 24) || [];
  const winds = weather.hourly.wind_speed_10m?.slice(start, start + 24) || [];
  const humidity = weather.hourly.relative_humidity_2m?.slice(start, start + 24) || [];

  return (
    <div className="bg-[#1e293b] rounded-xl border border-white/5 overflow-hidden mt-4">
      <div className="p-4 border-b border-white/5 flex justify-between items-center">
        <h3 className="text-sm font-semibold text-white">Hourly forecast</h3>
        <span className="text-xs text-white/50">48-hour details</span>
      </div>
      <div className="overflow-x-auto scrollbar-hide">
        <div className="flex min-w-max">
          {times.map((t: string, i: number) => {
            const hour = new Date(t).getHours();
            const isNow = selectedDayIndex === 0 && hour === new Date().getHours();
            const wState = getWeatherDetails(codes[i], hour >= 6 && hour < 18 ? 1 : 0);
            const WIcon = wState.icon;
            return (
              <div
                key={i}
                className={cn(
                  "flex flex-col items-center gap-2 px-4 py-5 min-w-[72px] border-r border-white/5 last:border-0 transition-colors",
                  isNow ? "bg-[#fcd34d]/10" : "hover:bg-white/5"
                )}
              >
                <span className={cn("text-[11px] font-semibold", isNow ? "text-[#fcd34d]" : "text-white/60")}>
                  {isNow ? "Now" : `${hour}:00`}
                </span>
                <WIcon className={cn("h-6 w-6", wState.color)} />
                <span className="text-sm font-bold text-white tabular-nums">{Math.round(temps[i])}°</span>
                <div className="flex items-center gap-1 mt-1">
                  <CloudRain className="h-3 w-3 text-blue-400" />
                  <span className="text-[10px] font-semibold text-blue-400 tabular-nums">{precips[i]}%</span>
                </div>
                <div className="flex items-center gap-1">
                  <Wind className="h-3 w-3 text-white/40" />
                  <span className="text-[10px] font-medium text-white/40 tabular-nums">{Math.round(winds[i])}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Droplets className="h-3 w-3 text-white/30" />
                  <span className="text-[10px] font-medium text-white/30 tabular-nums">{humidity[i]}%</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ============ PRECIPITATION TAB ============
export function PrecipitationTab({ weather, selectedDayIndex }: { weather: any; selectedDayIndex: number }) {
  if (!weather?.hourly) return null;
  const start = selectedDayIndex * 24;
  const times = weather.hourly.time?.slice(start, start + 24) || [];
  const probs = weather.hourly.precipitation_probability?.slice(start, start + 24) || [];
  const amounts = weather.hourly.precipitation?.slice(start, start + 24) || [];
  const maxProb = Math.max(...probs, 1);

  return (
    <div className="bg-[#1e293b] rounded-xl border border-white/5 overflow-hidden mt-4">
      <div className="p-4 border-b border-white/5 flex justify-between items-center">
        <h3 className="text-sm font-semibold text-white">Precipitation</h3>
        <div className="flex items-center gap-4 text-[10px] font-semibold text-white/50">
          <span className="flex items-center gap-1"><div className="h-2 w-2 rounded-full bg-blue-500" /> Probability</span>
          <span className="flex items-center gap-1"><div className="h-2 w-2 rounded-full bg-cyan-400" /> Amount</span>
        </div>
      </div>
      <div className="p-4">
        {/* Summary row */}
        <div className="grid grid-cols-3 gap-6 mb-6">
          <div className="bg-white/5 rounded-lg p-4">
            <p className="text-xs text-white/50 font-semibold mb-1">Max probability</p>
            <p className="text-2xl font-bold text-blue-400 tabular-nums">{maxProb}%</p>
          </div>
          <div className="bg-white/5 rounded-lg p-4">
            <p className="text-xs text-white/50 font-semibold mb-1">Total expected</p>
            <p className="text-2xl font-bold text-cyan-400 tabular-nums">{amounts.reduce((a: number, b: number) => a + b, 0).toFixed(1)} mm</p>
          </div>
          <div className="bg-white/5 rounded-lg p-4">
            <p className="text-xs text-white/50 font-semibold mb-1">Rainy hours</p>
            <p className="text-2xl font-bold text-white tabular-nums">{probs.filter((p: number) => p > 30).length}</p>
          </div>
        </div>
        {/* Bar chart */}
        <div className="flex items-end gap-1 h-40">
          {probs.map((prob: number, i: number) => {
            const h = (prob / 100) * 100;
            const hr = new Date(times[i]).getHours();
            return (
              <div key={i} className="flex-1 flex flex-col items-center gap-1 group">
                <span className="text-[8px] font-bold text-white/0 group-hover:text-white/70 transition-colors tabular-nums">{prob}%</span>
                <div className="w-full flex-1 flex items-end">
                  <div
                    className="w-full bg-blue-500/60 group-hover:bg-blue-400 rounded-t-sm transition-all"
                    style={{ height: `${h}%` }}
                  />
                </div>
                {i % 3 === 0 && <span className="text-[8px] font-semibold text-white/40 tabular-nums">{hr}:00</span>}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ============ WIND TAB ============
export function WindTab({ weather, selectedDayIndex }: { weather: any; selectedDayIndex: number }) {
  if (!weather?.hourly) return null;
  const start = selectedDayIndex * 24;
  const speeds = weather.hourly.wind_speed_10m?.slice(start, start + 24) || [];
  const dirs = weather.hourly.wind_direction_10m?.slice(start, start + 24) || [];
  const times = weather.hourly.time?.slice(start, start + 24) || [];
  const maxSpeed = Math.max(...speeds, 1);
  const currentSpeed = weather.current?.wind_speed_10m || 0;
  const currentGusts = weather.current?.wind_gusts_10m || 0;
  const currentDir = weather.current?.wind_direction_10m || 0;

  const dirLabel = (d: number) => {
    if (d >= 337.5 || d < 22.5) return "N";
    if (d < 67.5) return "NE";
    if (d < 112.5) return "E";
    if (d < 157.5) return "SE";
    if (d < 202.5) return "S";
    if (d < 247.5) return "SW";
    if (d < 292.5) return "W";
    return "NW";
  };

  return (
    <div className="bg-[#1e293b] rounded-xl border border-white/5 overflow-hidden mt-4">
      <div className="p-4 border-b border-white/5">
        <h3 className="text-sm font-semibold text-white">Wind</h3>
      </div>
      <div className="p-6">
        <div className="flex gap-8 mb-8">
          {/* Wind compass */}
          <div className="relative h-32 w-32 shrink-0">
            <div className="absolute inset-0 rounded-full border-2 border-white/10" />
            <span className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1 text-[9px] font-bold text-white/60">N</span>
            <span className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1 text-[9px] font-bold text-white/60">S</span>
            <span className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1 text-[9px] font-bold text-white/60">E</span>
            <span className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1 text-[9px] font-bold text-white/60">W</span>
            <div className="absolute inset-0 flex items-center justify-center">
              <Navigation
                className="h-10 w-10 text-blue-400 drop-shadow-lg"
                style={{ transform: `rotate(${currentDir}deg)` }}
              />
            </div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="mt-14 text-center">
                <p className="text-lg font-bold text-white tabular-nums">{Math.round(currentSpeed)}</p>
                <p className="text-[9px] text-white/50 font-semibold">km/h</p>
              </div>
            </div>
          </div>
          {/* Stats */}
          <div className="flex-1 grid grid-cols-3 gap-4">
            <div className="bg-white/5 rounded-lg p-4">
              <p className="text-xs text-white/50 font-semibold mb-1">Current speed</p>
              <p className="text-2xl font-bold text-white tabular-nums">{Math.round(currentSpeed)} <span className="text-sm font-normal text-white/50">km/h</span></p>
            </div>
            <div className="bg-white/5 rounded-lg p-4">
              <p className="text-xs text-white/50 font-semibold mb-1">Gusts</p>
              <p className="text-2xl font-bold text-white tabular-nums">{Math.round(currentGusts)} <span className="text-sm font-normal text-white/50">km/h</span></p>
            </div>
            <div className="bg-white/5 rounded-lg p-4">
              <p className="text-xs text-white/50 font-semibold mb-1">Direction</p>
              <p className="text-2xl font-bold text-white">{dirLabel(currentDir)} <span className="text-sm font-normal text-white/50">({Math.round(currentDir)}°)</span></p>
            </div>
          </div>
        </div>
        {/* Line graph */}
        <div className="flex items-end gap-1 h-32 border-t border-white/5 pt-4">
          {speeds.map((s: number, i: number) => {
            const h = (s / maxSpeed) * 100;
            const hr = new Date(times[i]).getHours();
            return (
              <div key={i} className="flex-1 flex flex-col items-center gap-1 group">
                <span className="text-[8px] font-bold text-white/0 group-hover:text-teal-400 transition-colors tabular-nums">{Math.round(s)}</span>
                <div className="w-full flex-1 flex items-end">
                  <div
                    className="w-full bg-teal-500/50 group-hover:bg-teal-400 rounded-t-sm transition-all"
                    style={{ height: `${h}%` }}
                  />
                </div>
                {i % 3 === 0 && <span className="text-[8px] font-semibold text-white/40 tabular-nums">{hr}:00</span>}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ============ AIR QUALITY TAB ============
export function AirQualityTab({ weather }: { weather: any }) {
  const aq = weather?.air_quality?.current;
  if (!aq) return <div className="bg-[#1e293b] rounded-xl border border-white/5 p-8 mt-4 text-center text-white/40 text-sm">Air quality data unavailable</div>;

  const aqi = aq.us_aqi || 0;
  const level = aqi <= 50 ? { label: "Good", color: "text-emerald-400", bg: "bg-emerald-500" }
    : aqi <= 100 ? { label: "Moderate", color: "text-yellow-400", bg: "bg-yellow-500" }
    : aqi <= 150 ? { label: "Unhealthy (Sensitive)", color: "text-orange-400", bg: "bg-orange-500" }
    : { label: "Unhealthy", color: "text-red-500", bg: "bg-red-500" };

  const pollutants = [
    { key: "PM2.5", val: aq.pm2_5, max: 50, unit: "µg/m³" },
    { key: "PM10", val: aq.pm10, max: 100, unit: "µg/m³" },
    { key: "NO₂", val: aq.nitrogen_dioxide, max: 200, unit: "µg/m³" },
    { key: "Ozone", val: aq.ozone, max: 180, unit: "µg/m³" },
    { key: "SO₂", val: aq.sulphur_dioxide, max: 250, unit: "µg/m³" },
    { key: "CO", val: aq.carbon_monoxide, max: 10000, unit: "µg/m³" },
  ];

  return (
    <div className="bg-[#1e293b] rounded-xl border border-white/5 overflow-hidden mt-4">
      <div className="p-4 border-b border-white/5">
        <h3 className="text-sm font-semibold text-white">Air Quality Index</h3>
      </div>
      <div className="p-6">
        <div className="flex items-center gap-8 mb-8">
          {/* AQI Circle */}
          <div className="relative h-32 w-32 shrink-0">
            <svg viewBox="0 0 100 100" className="w-full h-full transform -rotate-90">
              <circle cx="50" cy="50" r="42" fill="none" stroke="currentColor" strokeWidth="8" className="text-white/10" />
              <circle cx="50" cy="50" r="42" fill="none" stroke={aqi <= 50 ? "#10b981" : aqi <= 100 ? "#eab308" : aqi <= 150 ? "#f97316" : "#ef4444"}
                strokeWidth="8" strokeDasharray="264" strokeDashoffset={264 - (264 * Math.min(aqi, 300) / 300)} strokeLinecap="round" />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className={cn("text-3xl font-bold tabular-nums", level.color)}>{aqi}</span>
              <span className="text-[10px] font-semibold text-white/50">US AQI</span>
            </div>
          </div>
          <div className="flex-1">
            <p className={cn("text-xl font-bold", level.color)}>{level.label}</p>
            <p className="text-sm text-white/60 mt-1">The air quality is currently {level.label.toLowerCase()}. {aqi > 100 ? "Sensitive groups should reduce outdoor activity." : "It is safe for outdoor activities."}</p>
          </div>
        </div>
        {/* Pollutant bars */}
        <div className="grid grid-cols-2 gap-4">
          {pollutants.map(p => (
            <div key={p.key} className="bg-white/5 rounded-lg p-3">
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs font-bold text-white">{p.key}</span>
                <span className="text-[10px] font-semibold text-white/50 tabular-nums">{Math.round(p.val || 0)} {p.unit}</span>
              </div>
              <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                <div className="h-full rounded-full bg-gradient-to-r from-emerald-500 via-yellow-500 to-red-500" style={{ width: `${Math.min(((p.val || 0) / p.max) * 100, 100)}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ============ HUMIDITY TAB ============
export function HumidityTab({ weather, selectedDayIndex }: { weather: any; selectedDayIndex: number }) {
  if (!weather?.hourly) return null;
  const start = selectedDayIndex * 24;
  const humidities = weather.hourly.relative_humidity_2m?.slice(start, start + 24) || [];
  const dewPoints = weather.hourly.dew_point_2m?.slice(start, start + 24) || [];
  const times = weather.hourly.time?.slice(start, start + 24) || [];
  const currentHum = weather.current?.relative_humidity_2m || 0;
  const currentDew = dewPoints[0] || 0;

  return (
    <div className="bg-[#1e293b] rounded-xl border border-white/5 overflow-hidden mt-4">
      <div className="p-4 border-b border-white/5">
        <h3 className="text-sm font-semibold text-white">Humidity & Moisture</h3>
      </div>
      <div className="p-6">
        <div className="flex items-center gap-8 mb-8">
          {/* Circular gauge */}
          <div className="relative h-28 w-28 shrink-0">
            <svg viewBox="0 0 100 100" className="w-full h-full transform -rotate-90">
              <circle cx="50" cy="50" r="42" fill="none" stroke="currentColor" strokeWidth="8" className="text-white/10" />
              <circle cx="50" cy="50" r="42" fill="none" stroke="#3b82f6" strokeWidth="8"
                strokeDasharray="264" strokeDashoffset={264 - (264 * currentHum / 100)} strokeLinecap="round"
                className="drop-shadow-[0_0_8px_rgba(59,130,246,0.5)]" />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <Droplets className="h-4 w-4 text-blue-400 mb-0.5" />
              <span className="text-xl font-bold text-white tabular-nums">{currentHum}%</span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 flex-1">
            <div className="bg-white/5 rounded-lg p-4">
              <p className="text-xs text-white/50 font-semibold mb-1">Relative humidity</p>
              <p className="text-2xl font-bold text-blue-400 tabular-nums">{currentHum}%</p>
            </div>
            <div className="bg-white/5 rounded-lg p-4">
              <p className="text-xs text-white/50 font-semibold mb-1">Dew point</p>
              <p className="text-2xl font-bold text-white tabular-nums">{Math.round(currentDew)}°C</p>
            </div>
          </div>
        </div>
        {/* Horizontal bar chart for 24h */}
        <div className="flex items-end gap-1 h-32 border-t border-white/5 pt-4">
          {humidities.map((h: number, i: number) => {
            const hr = new Date(times[i]).getHours();
            return (
              <div key={i} className="flex-1 flex flex-col items-center gap-1 group">
                <span className="text-[8px] font-bold text-white/0 group-hover:text-blue-400 transition-colors tabular-nums">{h}%</span>
                <div className="w-full flex-1 flex items-end">
                  <div className="w-full bg-blue-500/40 group-hover:bg-blue-400 rounded-t-sm transition-all" style={{ height: `${h}%` }} />
                </div>
                {i % 3 === 0 && <span className="text-[8px] font-semibold text-white/40 tabular-nums">{hr}:00</span>}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
