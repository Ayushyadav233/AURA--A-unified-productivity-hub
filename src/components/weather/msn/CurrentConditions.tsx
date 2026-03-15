import { Cloud as CloudIcon, MapPin, Search } from "lucide-react";
import { getWeatherDetails, formatDay } from "@/lib/weather-utils";

interface CurrentConditionsProps {
  weather: any;
  selectedCity: any;
}

export function CurrentConditions({ weather, selectedCity }: CurrentConditionsProps) {
  if (!weather?.current) return null;

  const currentWeather = weather.current;
  const weatherState = getWeatherDetails(currentWeather.weather_code, currentWeather.is_day);
  const WeatherIcon = weatherState?.icon || CloudIcon;
  const aqi = weather.air_quality?.current?.us_aqi || 0;

  return (
    <div className="flex flex-col lg:flex-row gap-6 mt-6">
      {/* Left Panel: Primary Conditions */}
      <div className="flex-1 bg-[#1e293b] rounded-xl p-6 border border-white/5 shadow-lg flex flex-col justify-between">
        <div className="space-y-6">
          <div className="flex items-center gap-2 cursor-pointer hover:bg-white/5 w-fit px-2 py-1 -ml-2 rounded-md transition-colors">
            <MapPin className="h-4 w-4 text-white" />
            <h2 className="text-sm font-semibold text-white">{selectedCity?.name || "Location"}, {selectedCity?.country || "Country"}</h2>
            <Search className="h-3.5 w-3.5 text-white/50 ml-1" />
          </div>

          <div className="flex justify-between items-start">
            <div className="space-y-1">
              <p className="text-xs font-bold text-white/90">Current weather</p>
              <p className="text-xs text-white/50">5:41 PM</p>
              <div className="flex items-center gap-6 mt-4">
                <WeatherIcon className={`h-20 w-20 ${weatherState.color} drop-shadow-lg`} />
                <div>
                  <div className="flex items-start">
                    <h1 className="text-7xl font-bold tracking-tighter text-white tabular-nums">{Math.round(currentWeather.temperature_2m)}</h1>
                    <span className="text-3xl font-normal text-white/80 mt-2">°C</span>
                  </div>
                  <p className="text-lg font-semibold text-white mt-1">{weatherState.desc || "Mostly cloudy"}</p>
                  <p className="text-sm font-medium text-white/70">Feels like <span className="text-white">{Math.round(currentWeather.apparent_temperature)}°</span></p>
                </div>
              </div>
            </div>
            
            <button className="flex items-center gap-2 border border-white/20 px-3 py-1.5 rounded-md hover:bg-white/10 transition-colors">
              <span className="text-xs font-medium text-white/90">Seeing different weather?</span>
            </button>
          </div>

          <div className="pt-6">
            <p className="text-sm font-medium text-white/90">Expect partly sunny skies. The high will be {Math.round(weather.daily?.temperature_2m_max?.[0] || 22)}°.</p>
          </div>
        </div>

        {/* 6 Core Metrics Footer */}
        <div className="grid grid-cols-6 gap-4 pt-6 mt-6 border-t border-white/10">
          <div className="space-y-1">
             <div className="flex items-center gap-1.5"><p className="text-[11px] text-white/70">Air quality</p><div className="h-3 w-3 rounded-full border border-white/20 flex items-center justify-center text-[8px] opacity-70">i</div></div>
             <p className="font-semibold text-sm flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-orange-500" /> {aqi}</p>
          </div>
          <div className="space-y-1">
             <div className="flex items-center gap-1.5"><p className="text-[11px] text-white/70">Wind</p><div className="h-3 w-3 rounded-full border border-white/20 flex items-center justify-center text-[8px] opacity-70">i</div></div>
             <p className="font-semibold text-sm">{Math.round(currentWeather.wind_speed_10m)} km/h <span className="inline-block transform rotate-180">↑</span></p>
          </div>
          <div className="space-y-1">
             <div className="flex items-center gap-1.5"><p className="text-[11px] text-white/70">Humidity</p><div className="h-3 w-3 rounded-full border border-white/20 flex items-center justify-center text-[8px] opacity-70">i</div></div>
             <p className="font-semibold text-sm">{Math.round(currentWeather.relative_humidity_2m)}%</p>
          </div>
          <div className="space-y-1">
             <div className="flex items-center gap-1.5"><p className="text-[11px] text-white/70">Visibility</p><div className="h-3 w-3 rounded-full border border-white/20 flex items-center justify-center text-[8px] opacity-70">i</div></div>
             <p className="font-semibold text-sm">{Math.round((weather.hourly?.visibility?.[0] || 4000) / 1000)} km</p>
          </div>
          <div className="space-y-1">
             <div className="flex items-center gap-1.5"><p className="text-[11px] text-white/70">Pressure</p><div className="h-3 w-3 rounded-full border border-white/20 flex items-center justify-center text-[8px] opacity-70">i</div></div>
             <p className="font-semibold text-sm">{Math.round(currentWeather.pressure_msl)} mb</p>
          </div>
          <div className="space-y-1">
             <div className="flex items-center gap-1.5"><p className="text-[11px] text-white/70">Dew point</p><div className="h-3 w-3 rounded-full border border-white/20 flex items-center justify-center text-[8px] opacity-70">i</div></div>
             <p className="font-semibold text-sm">{Math.round(weather.hourly?.dew_point_2m?.[0] || 2)}°</p>
          </div>
        </div>
      </div>

      {/* Right Panel: Radar Placeholder */}
      <div className="w-full lg:w-[450px] bg-[#1e293b] rounded-xl border border-white/5 shadow-lg overflow-hidden flex flex-col relative group">
        <div className="flex-1 bg-[url('https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=2074&auto=format&fit=crop')] bg-cover bg-center brightness-75 contrast-125 grayscale-[20%] sepia-[30%] hue-rotate-15">
           <div className="absolute top-4 left-4 bg-[#111827]/80 backdrop-blur-md rounded-md p-1.5 flex gap-1 border border-white/10 shadow-xl text-white/70">
              <button className="p-1 hover:bg-white/10 rounded-sm hover:text-white transition-colors border-r border-white/10 pr-2"><div className="h-4 w-4 bg-orange-500 rounded-sm" /></button>
              <button className="p-1 hover:bg-white/10 rounded-sm hover:text-white transition-colors border-r border-white/10 px-2">💧</button>
              <button className="p-1 hover:bg-white/10 rounded-sm hover:text-white transition-colors border-r border-white/10 px-2">→</button>
              <button className="p-1 bg-yellow-400 text-black font-bold text-xs rounded-sm mx-1 px-2">AQI</button>
           </div>
           
           {/* Mock city heat labels */}
           <div className="absolute top-10 right-20 text-[10px] font-bold text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)] flex flex-col items-center">
             <span>Kishtwar</span>
             <span>126</span>
           </div>
           <div className="absolute top-1/2 left-1/3 text-[10px] font-bold text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)] flex flex-col items-center">
             <span>Lahore</span>
             <span>127</span>
           </div>
           <div className="absolute bottom-1/3 right-1/3 text-[10px] font-bold text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)] flex flex-col items-center">
             <div className="h-2 w-2 bg-orange-400 rounded-full border border-white mb-0.5" />
             <span>Chandigarh</span>
             <span>117</span>
           </div>
        </div>
        <div className="h-10 bg-[#cf6a3b] text-white flex items-center justify-between px-4 text-xs font-bold shrink-0">
          <span>Check global air quality</span>
          <button className="hover:underline opacity-90 transition-opacity">Open Map</button>
        </div>
      </div>
    </div>
  );
}
