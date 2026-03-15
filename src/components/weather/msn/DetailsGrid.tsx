import { cn } from "@/lib/utils";
import { 
  Thermometer, 
  Wind, 
  Droplets, 
  Eye, 
  Gauge, 
  Sun,
  Sunrise,
  Sunset,
  Moon,
  Cloud as CloudIcon,
  Navigation
} from "lucide-react";
import { formatTime } from "@/lib/weather-utils";

interface DetailsGridProps {
  weather: any;
}

export function DetailsGrid({ weather }: DetailsGridProps) {
  if (!weather?.current) return null;

  const current = weather.current;
  const hourly = weather.hourly;
  const aqi = weather.air_quality?.current?.us_aqi || 0;

  // Custom arc component for Sun/Moon cards
  const ArcViz = ({ type, start, end, progress }: { type: 'sun' | 'moon', start: string, end: string, progress: number }) => (
    <div className="relative h-24 w-full mt-4 flex flex-col justify-end">
      <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full overflow-visible">
        <path d="M 10 90 A 40 40 0 0 1 90 90" fill="none" stroke="currentColor" strokeWidth="2" className="text-white/10" />
        <path 
           d="M 10 90 A 40 40 0 0 1 90 90" 
           fill="none" 
           stroke={type === 'sun' ? "#f59e0b" : "#60a5fa"} 
           strokeWidth="3" 
           strokeLinecap="round" 
           strokeDasharray="251" 
           strokeDashoffset={251 - (251 * progress)}
        />
        {/* Current position dot */}
        <circle cx={10 + 40 * (1 - Math.cos(Math.PI * progress))} cy={90 - 40 * Math.sin(Math.PI * progress)} r="4" fill={type === 'sun' ? "#f59e0b" : "#60a5fa"} className="shadow-lg" />
      </svg>
      <div className="flex justify-between items-center relative z-10 px-2 mt-2">
        <div className="flex flex-col gap-1 items-start">
          <span className="text-[10px] font-semibold text-white/50">{type === 'sun' ? 'AM' : 'PM'}</span>
          <span className="text-xl font-bold tabular-nums pr-1 leading-none">{start}</span>
          <span className="text-[10px] font-semibold">{type === 'sun' ? 'Sunrise' : 'Moonrise'}</span>
        </div>
        <div className="flex flex-col gap-1 items-end text-right">
          <span className="text-[10px] font-semibold text-white/50">PM</span>
          <span className="text-xl font-bold tabular-nums pl-1 leading-none">{end}</span>
          <span className="text-[10px] font-semibold">{type === 'sun' ? 'Sunset' : 'Moonset'}</span>
        </div>
      </div>
      <div className="absolute top-8 left-1/2 -translate-x-1/2 text-[10px] font-bold text-white shadow-sm px-2 py-0.5 rounded-sm bg-[#1e293b]/80 backdrop-blur-sm border border-white/5">
        {type === 'sun' ? '11 hrs 54 mins' : '10 hrs 29 mins'}
      </div>
    </div>
  );

  return (
    <div className="mt-12 space-y-4">
      <h2 className="text-lg font-semibold text-white px-2">Weather details <span className="text-sm font-normal text-white/50 ml-2">5:41 PM</span></h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* 1. Temperature */}
        <div className="bg-[#1e293b] rounded-xl p-4 flex flex-col justify-between border border-transparent hover:border-white/10 transition-colors h-48">
           <h3 className="text-xs font-semibold text-white/90">Temperature</h3>
           <div className="flex-1 flex flex-col justify-end mt-4">
              <div className="relative h-12 w-full">
                 <svg viewBox="0 0 100 40" className="w-full h-full overflow-visible">
                    <path d="M0 20 Q 50 10, 100 30" fill="none" stroke="#2dd4bf" strokeWidth="3" strokeLinecap="round" />
                    <circle cx="80" cy="25" r="4" fill="#0f172a" stroke="#2dd4bf" strokeWidth="2" />
                 </svg>
              </div>
              <p className="text-4xl font-bold tabular-nums text-right -mt-2">{Math.round(current.temperature_2m)}°</p>
           </div>
           <div className="mt-4 pt-3 border-t border-white/10">
              <p className="text-xs font-semibold text-white flex items-center gap-1">Falling <span className="h-1.5 w-1.5 rounded-full bg-blue-500 inline-block" /></p>
              <p className="text-[10px] text-white/60 leading-tight mt-1 line-clamp-2">Falling with a low of 12° at 11:00 pm. Tomorrow expected to be warmer than today.</p>
           </div>
        </div>

        {/* 2. Feels like */}
        <div className="bg-[#1e293b] rounded-xl p-4 flex flex-col justify-between border border-transparent hover:border-white/10 transition-colors h-48">
           <h3 className="text-xs font-semibold text-white/90">Feels like</h3>
           <div className="flex-1 flex flex-col justify-center mt-2">
              <div className="w-full h-2 bg-gradient-to-r from-blue-500 via-blue-400 to-[#3b82f6] rounded-full relative">
                 <div className="absolute top-1/2 right-[10%] -translate-y-1/2 h-4 w-4 bg-white rounded-full shadow-md" />
              </div>
              <p className="text-[9px] font-semibold text-white/40 mt-3 uppercase tracking-wider">Dominant factor: humidity</p>
              <div className="flex items-end gap-4 mt-1">
                 <div>
                    <span className="text-[10px] text-white/50">Feels like: </span>
                    <span className="text-2xl font-bold">{Math.round(current.apparent_temperature)}°</span>
                 </div>
                 <div>
                    <span className="text-[10px] text-white/50">Temperature: </span>
                    <span className="text-xl font-bold">{Math.round(current.temperature_2m)}°</span>
                 </div>
              </div>
           </div>
           <div className="mt-2 pt-3 border-t border-white/10">
              <p className="text-xs font-semibold text-white flex items-center gap-1">Comfortable <span className="h-1.5 w-1.5 rounded-full bg-blue-500 inline-block" /></p>
              <p className="text-[10px] text-white/60 leading-tight mt-1 line-clamp-2">Feels warmer than the actual temperature due to the humidity.</p>
           </div>
        </div>

        {/* 3. Cloud cover */}
        <div className="bg-[#1e293b] rounded-xl p-4 flex flex-col justify-between border border-transparent hover:border-white/10 transition-colors h-48">
           <h3 className="text-xs font-semibold text-white/90">Cloud cover</h3>
           <div className="flex-1 flex items-center justify-center relative mt-2">
              <div className="h-24 w-24 bg-white/5 rounded-full flex items-center justify-center relative">
                 <CloudIcon className="h-12 w-12 text-white/30 absolute -ml-4 mt-2" fill="currentColor" />
                 <CloudIcon className="h-16 w-16 text-white/80 absolute shadow-lg" fill="currentColor" />
                 <span className="absolute text-[10px] font-bold text-white/90 z-10 whitespace-nowrap bg-black/40 px-2 py-0.5 rounded-full backdrop-blur-sm">Mostly Cloudy</span>
              </div>
           </div>
           <div className="mt-2 pt-3 border-t border-white/10">
              <p className="text-xs font-semibold text-white flex items-center gap-1">Mostly Cloudy ({current.cloud_cover}%) <span className="h-1.5 w-1.5 rounded-full bg-blue-500 inline-block" /></p>
              <p className="text-[10px] text-white/60 leading-tight mt-1 line-clamp-2">Decreasing with partly cloudy sky at 6:00 pm. Tomorrow expected to see more cloud cover...</p>
           </div>
        </div>

        {/* 4. Precipitation */}
        <div className="bg-[#1e293b] rounded-xl p-4 flex flex-col justify-between border border-transparent hover:border-white/10 transition-colors h-48">
           <h3 className="text-xs font-semibold text-white/90">Precipitation</h3>
           <div className="flex-1 flex items-center justify-center mt-2">
              <div className="h-24 w-24 rounded-full border-4 border-white/10 flex items-center justify-center flex-col">
                 <span className="text-2xl font-bold tabular-nums">0.12<span className="text-sm font-semibold ml-0.5">cm</span></span>
                 <span className="text-[9px] font-semibold text-white/50 mt-1">in next 24h</span>
              </div>
           </div>
           <div className="mt-2 pt-3 border-t border-white/10">
              <p className="text-xs font-semibold text-white flex items-center gap-1">No Precipitation <span className="h-1.5 w-1.5 rounded-full bg-yellow-500 inline-block" /></p>
              <p className="text-[10px] text-white/60 leading-tight mt-1 line-clamp-2">Light rain expected in next 24 hours. Tomorrow is expected to see similar precipitation as today.</p>
           </div>
        </div>

        {/* 5. Wind */}
        <div className="bg-[#1e293b] rounded-xl p-4 flex flex-col justify-between border border-transparent hover:border-white/10 transition-colors h-48">
           <h3 className="text-xs font-semibold text-white/90">Wind</h3>
           <div className="flex-1 flex items-center justify-center gap-6 mt-4">
              <div className="relative h-20 w-20 rounded-full border border-white/10 flex items-center justify-center">
                 <span className="absolute top-1 text-[8px] font-bold text-white/50">N</span>
                 <span className="absolute bottom-1 text-[8px] font-bold text-white/50">S</span>
                 <span className="absolute right-1 text-[8px] font-bold text-white/50">E</span>
                 <span className="absolute left-1 text-[8px] font-bold text-white/50">W</span>
                 <div className="h-14 w-4 bg-[#3b82f6] rounded-t-full rounded-b border border-[#1d4ed8]" style={{ transform: `rotate(${current.wind_direction_10m}deg)` }} />
              </div>
              <div className="space-y-3">
                 <div>
                    <p className="text-[10px] text-white/60 font-semibold mb-0.5">From N (0°)</p>
                    <div className="flex items-baseline gap-1.5">
                       <span className="text-xl font-bold tabular-nums">{Math.round(current.wind_speed_10m)}</span>
                       <span className="text-[9px] text-white/50 font-semibold leading-tight flex flex-col"><span>km/h</span><span>Wind Speed</span></span>
                    </div>
                 </div>
                 <div className="flex items-baseline gap-1.5">
                    <span className="text-xl font-bold tabular-nums">{Math.round(current.wind_gusts_10m)}</span>
                    <span className="text-[9px] text-white/50 font-semibold leading-tight flex flex-col"><span>km/h</span><span>Wind Gust</span></span>
                 </div>
              </div>
           </div>
           <div className="mt-4 pt-3 border-t border-white/10">
              <p className="text-xs font-semibold text-white flex items-center gap-1">Force: 1 (Light Air) <span className="h-1.5 w-1.5 rounded-full bg-yellow-500 inline-block" /></p>
              <p className="text-[10px] text-white/60 leading-tight mt-1 line-clamp-2">Steady with averages holding at 3 km/h (gusts to 27) expected from the SE through the night...</p>
           </div>
        </div>

        {/* 6. Humidity */}
        <div className="bg-[#1e293b] rounded-xl p-4 flex flex-col justify-between border border-transparent hover:border-white/10 transition-colors h-48">
           <h3 className="text-xs font-semibold text-white/90">Humidity</h3>
           <div className="flex-1 flex items-center gap-8 mt-4 pl-2">
              <div className="flex gap-1 h-14 items-end">
                 {[...Array(8)].map((_, i) => (
                    <div key={i} className={`w-2.5 rounded-full ${i < 3 ? 'bg-[#3b82f6] h-10' : 'bg-white/10 h-14'}`} />
                 ))}
              </div>
              <div className="space-y-3">
                 <div>
                    <div className="flex items-baseline gap-1.5">
                       <span className="text-2xl font-bold tabular-nums">{Math.round(current.relative_humidity_2m)}%</span>
                    </div>
                    <span className="text-[9px] text-white/60 font-semibold leading-tight block">Relative Humidity</span>
                 </div>
                 <div>
                    <div className="flex items-baseline gap-1.5">
                       <span className="text-xl font-bold tabular-nums">{Math.round(hourly?.dew_point_2m?.[0] || 2)}°</span>
                    </div>
                    <span className="text-[9px] text-white/60 font-semibold leading-tight block">Dew point</span>
                 </div>
              </div>
           </div>
           <div className="mt-4 pt-3 border-t border-white/10">
              <p className="text-xs font-semibold text-white flex items-center gap-1">Dry <span className="h-1.5 w-1.5 rounded-full bg-orange-500 inline-block" /></p>
              <p className="text-[10px] text-white/60 leading-tight mt-1 line-clamp-2">Increasing with a peak of 42% at 9:00 pm. Tomorrow's humidity levels are expected to be...</p>
           </div>
        </div>

        {/* 7. UV */}
        <div className="bg-[#1e293b] rounded-xl p-4 flex flex-col justify-between border border-transparent hover:border-white/10 transition-colors h-48">
           <h3 className="text-xs font-semibold text-white/90">UV</h3>
           <div className="flex-1 flex items-center justify-center mt-2">
              <div className="relative h-24 w-24">
                 <svg viewBox="0 0 100 100" className="w-full h-full transform -rotate-90">
                    <circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" strokeWidth="6" className="text-white/10" strokeDasharray="180" strokeDashoffset="40" />
                    <circle cx="50" cy="50" r="40" fill="none" stroke="#eab308" strokeWidth="6" strokeDasharray="251" strokeDashoffset={251 - (251 * 0.2)} strokeLinecap="round" />
                    <circle cx="50" cy="10" r="4" fill="#1e293b" stroke="#eab308" strokeWidth="2" className="transform origin-center rotate-45" />
                 </svg>
                 <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-3xl font-bold tabular-nums">2</span>
                 </div>
              </div>
           </div>
           <div className="mt-2 pt-3 border-t border-white/10">
              <p className="text-xs font-semibold text-white flex items-center gap-1">Low <span className="h-1.5 w-1.5 rounded-full bg-yellow-500 inline-block" /></p>
              <p className="text-[10px] text-white/60 leading-tight mt-1 line-clamp-2">Tomorrow's maximum UV level will be low.</p>
           </div>
        </div>

        {/* 8. AQI */}
        <div className="bg-[#1e293b] rounded-xl p-4 flex flex-col justify-between border border-transparent hover:border-white/10 transition-colors h-48">
           <h3 className="text-xs font-semibold text-white/90">AQI</h3>
           <div className="flex-1 flex items-center justify-center mt-2">
              <div className="relative h-24 w-24">
                 <svg viewBox="0 0 100 100" className="w-full h-full transform -rotate-90">
                    <circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" strokeWidth="6" className="text-white/10" strokeDasharray="180" strokeDashoffset="40" />
                    <circle cx="50" cy="50" r="40" fill="none" stroke="#f97316" strokeWidth="6" strokeDasharray="251" strokeDashoffset={251 - (251 * 0.6)} strokeLinecap="round" />
                    <circle cx="50" cy="10" r="4" fill="#1e293b" stroke="#f97316" strokeWidth="2" className="transform origin-center rotate-[160deg]" />
                 </svg>
                 <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-3xl font-bold tabular-nums">{aqi}</span>
                 </div>
              </div>
           </div>
           <div className="mt-2 pt-3 border-t border-white/10">
              <p className="text-xs font-semibold text-white flex items-center gap-1">Poor <span className="h-1.5 w-1.5 rounded-full bg-blue-500 inline-block" /></p>
              <p className="text-[10px] text-white/60 leading-tight mt-1 line-clamp-2">Deteriorating air quality with primary pollutant: O₃ 60 ppb.</p>
           </div>
        </div>

        {/* 9. Visibility */}
        <div className="bg-[#1e293b] rounded-xl p-4 flex flex-col justify-between border border-transparent hover:border-white/10 transition-colors h-48">
           <h3 className="text-xs font-semibold text-white/90">Visibility</h3>
           <div className="flex-1 flex flex-col items-center justify-center gap-1 mt-4">
              <div className="w-12 h-1.5 rounded-full bg-[#10b981]/20" />
              <div className="w-16 h-1.5 rounded-full bg-[#10b981]/40" />
              <div className="w-20 h-1.5 rounded-full bg-[#10b981]/60" />
              <div className="w-24 h-1.5 rounded-full bg-[#10b981]/80" />
              <div className="w-28 h-2 rounded-full bg-[#10b981] mt-1 shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
              <p className="text-2xl font-bold tabular-nums mt-2">4 <span className="text-[10px] font-semibold text-white/50">km</span></p>
           </div>
           <div className="mt-4 pt-3 border-t border-white/10">
              <p className="text-xs font-semibold text-white flex items-center gap-1">Good <span className="h-1.5 w-1.5 rounded-full bg-yellow-500 inline-block" /></p>
              <p className="text-[10px] text-white/60 leading-tight mt-1 line-clamp-2">Tomorrow's visibility is expected to be similar to today.</p>
           </div>
        </div>

        {/* 10. Pressure */}
        <div className="bg-[#1e293b] rounded-xl p-4 flex flex-col justify-between border border-transparent hover:border-white/10 transition-colors h-48">
           <h3 className="text-xs font-semibold text-white/90">Pressure</h3>
           <div className="flex-1 flex flex-col justify-center mt-2 px-2">
              <div className="relative h-2 w-full bg-gradient-to-r from-purple-400 via-indigo-500 to-slate-600 rounded-full transform -rotate-6">
                 <div className="absolute top-1/2 left-[70%] -translate-y-1/2 h-4 w-4 bg-white rounded-full shadow-md border-2 border-indigo-500" />
              </div>
              <div className="mt-6 flex items-baseline gap-1">
                 <span className="text-3xl font-bold tabular-nums">{Math.round(current.pressure_msl)}</span>
                 <div className="flex flex-col">
                    <span className="text-[10px] font-semibold text-white/60">mb</span>
                    <span className="text-[8px] text-white/40">5:41 PM (Now)</span>
                 </div>
              </div>
           </div>
           <div className="mt-2 pt-3 border-t border-white/10">
              <p className="text-xs font-semibold text-white flex items-center gap-1">Rising <span className="h-1.5 w-1.5 rounded-full bg-orange-500 inline-block" /></p>
              <p className="text-[10px] text-white/60 leading-tight mt-1 line-clamp-2">Expected to rise in the next 3 hours.</p>
           </div>
        </div>

        {/* 11. Sun */}
        <div className="bg-[#1e293b] rounded-xl p-4 flex flex-col justify-between border border-transparent hover:border-white/10 transition-colors h-48">
           <h3 className="text-xs font-semibold text-white/90">Sun</h3>
           <ArcViz type="sun" start="6:32" end="6:27" progress={0.65} />
        </div>

        {/* 12. Moon */}
        <div className="bg-[#1e293b] rounded-xl p-4 flex flex-col justify-between border border-transparent hover:border-white/10 transition-colors h-48">
           <h3 className="text-xs font-semibold text-white/90">Moon</h3>
           <ArcViz type="moon" start="4:15" end="2:45" progress={0.3} />
        </div>

      </div>

      {/* Trailing row for Moon Phase and mock data component */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-4">
         {/* 13. Moon phase */}
         <div className="bg-[#1e293b] rounded-xl p-4 flex flex-col justify-between border border-transparent hover:border-white/10 transition-colors h-48">
            <h3 className="text-xs font-semibold text-white/90">Moon phase</h3>
            <div className="flex-1 flex items-center justify-center gap-6 mt-2">
               <div className="h-20 w-20 rounded-full border border-white/10 overflow-hidden relative shadow-inner [clip-path:circle(50%_at_50%_50%)] bg-[#1e293b]">
                  {/* Left luminous crescent */}
                  <div className="absolute inset-y-0 left-0 w-3/4 bg-[#facc15] shadow-[0_0_15px_rgba(250,204,21,0.5)]" />
                  {/* Right masking arc */}
                  <div className="absolute inset-y-0 -right-[15%] w-[65%] rounded-full bg-[#1e293b] scale-110 shadow-[-10px_0_20px_rgba(0,0,0,0.6)]" />
               </div>
               <div className="flex flex-col">
                  <span className="text-3xl font-bold tabular-nums -mb-1">23%</span>
                  <span className="text-[10px] font-semibold text-white/50">Phase of moon</span>
               </div>
            </div>
            <div className="mt-2 flex items-center gap-2">
               <div className="h-2.5 w-2.5 rounded-full bg-[#facc15]" />
               <div className="flex flex-col">
                  <span className="text-xs text-white/80 font-medium leading-none mb-1">Next full moon</span>
                  <span className="text-xs font-bold leading-none">2 Apr</span>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
}
