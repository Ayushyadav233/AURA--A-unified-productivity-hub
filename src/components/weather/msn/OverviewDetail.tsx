import { Cloud as CloudIcon, CloudRain, Sun, ChevronRight } from "lucide-react";

interface OverviewDetailProps {
  weather: any;
  selectedDayIndex: number;
}

export function OverviewDetail({ weather, selectedDayIndex }: OverviewDetailProps) {
  if (!weather?.hourly) return null;

  // Mocking hourly data for the selected day. 
  // In a real app we'd filter the 168 hours of data by the date string.
  // For UI parity, we map a 24-hour segment.
  const startIndex = selectedDayIndex * 24;
  const hours = weather.hourly.time.slice(startIndex, startIndex + 24).filter((_: any, i: number) => i % 2 === 0); // Every 2 hours
  const temps = weather.hourly.temperature_2m.slice(startIndex, startIndex + 24).filter((_: any, i: number) => i % 2 === 0);
  const precips = weather.hourly.precipitation_probability.slice(startIndex, startIndex + 24).filter((_: any, i: number) => i % 2 === 0);

  const maxTemp = Math.max(...weather.hourly.temperature_2m.slice(startIndex, startIndex + 24)) + 5;
  const minTemp = Math.min(...weather.hourly.temperature_2m.slice(startIndex, startIndex + 24)) - 5;
  const range = maxTemp - minTemp;

  return (
    <div className="bg-[#1e293b] rounded-xl border border-white/5 overflow-hidden flex flex-col mt-4">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-white/5 bg-[#1e293b]/50">
        <h3 className="text-sm font-semibold text-white">Overview</h3>
        <label className="flex items-center gap-2 cursor-pointer">
          <div className="relative inline-flex items-center h-5 rounded-full w-9 bg-white/20">
            <span className="inline-block w-3.5 h-3.5 transform translate-x-1 bg-white rounded-full transition-transform" />
          </div>
          <span className="text-xs font-medium text-white/50 hover:text-white transition-colors">Feels like</span>
        </label>
      </div>

      {/* Graph Area */}
      <div className="relative h-64 w-full p-4 flex">
        
        {/* Y-Axis Labels */}
        <div className="flex flex-col justify-between h-full pr-4 text-[10px] font-semibold text-white/50 pb-8 shrink-0 border-r border-white/5">
          <span>30°</span>
          <span>20°</span>
          <span>10°</span>
          <span>0°</span>
          <span>-10°</span>
        </div>

        {/* Chart Content Area */}
        <div className="flex-1 relative w-full h-full pb-8">
           
           {/* Horizontal Grid Lines */}
           <div className="absolute inset-0 flex flex-col justify-between pb-8 pointer-events-none">
             {[...Array(5)].map((_, i) => (
                <div key={i} className="w-full border-t border-white/5" />
             ))}
           </div>

           {/* Data Overlay */}
           <div className="absolute inset-0 flex items-end justify-between pl-4 pb-12 pointer-events-none">
             {hours.map((time: string, i: number) => {
               const heightPct = ((temps[i] - minTemp) / range) * 100;
               return (
                 <div key={i} className="flex flex-col items-center justify-end h-full relative w-12">
                   {/* Top Icon and Label */}
                   <div 
                     className="absolute flex flex-col items-center gap-1 -translate-y-12"
                     style={{ bottom: `${heightPct}%` }}
                   >
                      <span className="text-[10px] font-semibold text-white/70 whitespace-nowrap">
                        {new Date(time).toLocaleTimeString([], { hour: 'numeric', hour12: true })}
                      </span>
                      <Sun className="h-4 w-4 text-orange-400 drop-shadow-sm" />
                      <span className="text-xs font-bold text-white tabular-nums drop-shadow-md">{Math.round(temps[i])}°</span>
                   </div>
                 </div>
               )
             })}
           </div>

           {/* The Mountain Graph (SVG visual) */}
           <svg className="absolute inset-0 w-full h-full pb-8 pointer-events-none overflow-visible preserve-3d" preserveAspectRatio="none">
             <defs>
               <linearGradient id="mountain-gradient" x1="0" x2="0" y1="0" y2="1">
                 <stop offset="0%" stopColor="#4ade80" stopOpacity="0.4" />
                 <stop offset="100%" stopColor="#0ea5e9" stopOpacity="0.1" />
               </linearGradient>
             </defs>
             <path 
               d={`M0 0 L0 100 Q 150 90, 300 120 T 600 110 T 900 130 L900 200 L0 200 Z`} 
               fill="url(#mountain-gradient)" 
               stroke="#4ade80" 
               strokeWidth="2" 
               className="w-full h-full drop-shadow-[0_0_8px_rgba(74,222,128,0.5)]" 
               vectorEffect="non-scaling-stroke"
               transform="scale(1, 0.8) translate(0, 40)"
             />
           </svg>

           {/* Precipitation Base Bar */}
           <div className="absolute bottom-0 left-0 w-full h-6 border-t border-b border-white/5 flex">
             <div className="flex-1 bg-[#475569]/30 border-r border-[#1e293b]" />
             {precips.map((prob: number, i: number) => (
               <div key={i} className={`flex-1 flex justify-center items-center border-r border-[#1e293b] text-[10px] font-bold ${prob > 0 ? "bg-[#0ea5e9]/20 text-[#38bdf8]" : "bg-transparent text-white/20"}`}>
                 {prob > 0 && <CloudRain className="h-3 w-3 mr-0.5 inline" />}
                 {prob}%
               </div>
             ))}
             <div className="flex-1 bg-[#475569]/30" />
           </div>

           {/* Navigation Chevrons inside graph area */}
           <div className="absolute inset-y-0 left-0 flex items-center mb-8">
             <button className="h-20 w-6 bg-black/40 hover:bg-black/60 rounded-r-md flex items-center justify-center backdrop-blur-sm transition-colors border border-white/10 border-l-0">
               <ChevronRight className="h-4 w-4 text-white transform rotate-180" />
             </button>
           </div>
           <div className="absolute inset-y-0 right-0 flex items-center mb-8">
             <button className="h-20 w-6 bg-black/40 hover:bg-black/60 rounded-l-md flex items-center justify-center backdrop-blur-sm transition-colors border border-white/10 border-r-0">
               <ChevronRight className="h-4 w-4 text-white" />
             </button>
           </div>

        </div>
      </div>
      
      {/* Footer Legend */}
      <div className="p-3 bg-[#1e293b] border-t border-white/5 text-[10px] font-medium text-white/50 flex justify-between">
        <div className="flex items-center gap-1.5 hover:text-white transition-colors cursor-pointer">
          <div className="h-2 w-2 rounded-full bg-yellow-400" /> Temperature
        </div>
        <div className="flex items-center gap-1.5">
          <div className="h-2 w-2 rounded-full bg-slate-300" /> Moon phase: <span className="text-white font-bold ml-0.5">Waning Crescent</span>
        </div>
      </div>

    </div>
  );
}
