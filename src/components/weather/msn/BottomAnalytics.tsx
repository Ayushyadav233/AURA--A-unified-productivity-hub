import { Calendar, BarChart3, TrendingUp, TrendingDown, CloudRain, Wind, Thermometer, Droplets } from "lucide-react";
import { cn } from "@/lib/utils";

interface BottomAnalyticsProps {
  weather?: any;
}

export function BottomAnalytics({ weather }: BottomAnalyticsProps) {
  return (
    <div className="space-y-12 pb-24 mt-8">
      
      {/* 1. Monthly Calendar Grid */}
      <div className="space-y-4">
        <h2 className="text-lg font-semibold text-white px-2">Monthly</h2>
        <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-2">
            {["March", "April", "May", "June", "July", "August", "September", "October", "November", "December", "January", "February"].map((month, i) => (
                <button 
                  key={month}
                  className={cn(
                      "px-8 py-2.5 rounded-md text-sm font-semibold transition-colors shrink-0",
                      i === 0 ? "bg-[#fcd34d] text-black" : "bg-[#1e293b] text-white hover:bg-white/10"
                  )}
                >
                    {i === 10 ? <span className="flex flex-col"><span className="text-[8px] leading-tight opacity-50">2027</span>January</span> : month}
                </button>
            ))}
        </div>

        <div className="bg-[#1e293b] rounded-xl border border-white/5 p-4 grid grid-cols-7 gap-1">
           {/* Calendar Header */}
           {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
               <div key={day} className="text-xs font-semibold text-white/50 p-2">{day}</div>
           ))}
           {/* Mock Month Days */}
           {Array.from({length: 31}).map((_, i) => (
               <div key={i} className={cn("h-24 p-2 rounded-lg flex flex-col justify-between hover:bg-white/5 transition-colors cursor-pointer", i === 13 ? "border border-[#fcd34d] bg-white/5" : "")}>
                   <span className="text-xs font-semibold text-white/70">{i + 1}</span>
                   <div className="flex justify-between items-end">
                       <span className="text-2xl pt-1">☀️</span>
                       <div className="flex flex-col items-end">
                           <span className="text-sm font-bold text-white tabular-nums">{Math.floor(Math.random() * 10) + 15}°</span>
                           <span className="text-xs font-semibold text-white/50 tabular-nums">{Math.floor(Math.random() * 5) + 2}°</span>
                       </div>
                   </div>
               </div>
           ))}
        </div>
        
        {/* Weather Overview Donut */}
        <div className="bg-[#1e293b] rounded-xl border border-white/5 p-6 w-full md:w-1/2 lg:w-1/3">
           <h3 className="text-xs font-semibold text-white/50 mb-6">Weather overview</h3>
           <div className="flex items-center gap-8">
               <div className="relative h-32 w-32 shrink-0">
                  <svg viewBox="0 0 100 100" className="w-full h-full transform -rotate-90">
                     {/* Blue Rain Segment */}
                     <circle cx="50" cy="50" r="40" fill="none" stroke="#3b82f6" strokeWidth="15" strokeDasharray="251" strokeDashoffset={251 * 0.75} />
                     {/* Orange Sun Segment */}
                     <circle cx="50" cy="50" r="40" fill="none" stroke="#f97316" strokeWidth="15" strokeDasharray="251" strokeDashoffset={251 * 0.25} className="transform origin-center rotate-[90deg]" />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                     <span className="text-xs font-semibold text-white/50">2026</span>
                     <span className="text-2xl font-bold text-white">Mar</span>
                  </div>
               </div>
               <div className="space-y-3 flex-1">
                   <div className="flex justify-between text-xs pt-1 border-t border-transparent">
                      <span className="text-white/70 flex items-center gap-1.5"><div className="h-1.5 w-1.5 rounded-full bg-[#f97316]" /> Sunny/Cloudy days</span>
                      <span className="font-bold text-white">23</span>
                   </div>
                   <div className="flex justify-between text-xs pt-1 border-t border-white/5">
                      <span className="text-white/70 flex items-center gap-1.5"><div className="h-1.5 w-1.5 rounded-full bg-[#3b82f6]" /> Rain/Snow days</span>
                      <span className="font-bold text-white">8</span>
                   </div>
                   <div className="flex justify-between text-xs pt-1 border-t border-white/5">
                      <span className="text-white/70 flex items-center gap-1.5"><TrendingUp className="h-3 w-3" /> Average high</span>
                      <span className="font-bold text-white">18°</span>
                   </div>
                   <div className="flex justify-between text-xs pt-1 border-t border-white/5">
                      <span className="text-white/70 flex items-center gap-1.5"><TrendingDown className="h-3 w-3" /> Average low</span>
                      <span className="font-bold text-white">5°</span>
                   </div>
               </div>
           </div>
        </div>
      </div>

      {/* 2. Weather Trends & Climate Info */}
      <div className="space-y-4">
         <div className="flex justify-between items-center px-2">
            <h2 className="text-lg font-semibold text-white">Weather trends</h2>
            <div className="flex gap-2">
               <button className="text-xs font-semibold text-white/70 bg-[#1e293b] border border-white/10 px-3 py-1.5 rounded-md hover:bg-white/10 flex items-center gap-1">🗓 Last 12 months <span className="text-[8px] ml-1">▼</span></button>
               <button className="text-xs font-semibold text-white/70 bg-[#1e293b] border border-white/10 px-3 py-1.5 rounded-md hover:bg-white/10 flex items-center gap-1">📅 All months <span className="text-[8px] ml-1">▼</span></button>
            </div>
         </div>

         {/* Trends Chart Area */}
         <div className="bg-[#1e293b] rounded-xl border border-white/5 overflow-hidden">
            {/* Chart Tabs */}
            <div className="flex gap-4 p-4 border-b border-white/5">
               <button className="bg-[#fcd34d] text-black px-4 py-1.5 rounded-full text-xs font-bold flex items-center gap-1.5"><Thermometer className="h-3.5 w-3.5" /> Temperature</button>
               <button className="text-white/70 hover:text-white px-4 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-colors"><CloudRain className="h-3.5 w-3.5" /> Precipitation</button>
               <button className="text-white/70 hover:text-white px-4 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-colors"><Droplets className="h-3.5 w-3.5" /> Humidity</button>
               <button className="text-white/70 hover:text-white px-4 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-colors"><Wind className="h-3.5 w-3.5" /> Wind</button>
            </div>
            
            <div className="h-80 w-full relative p-4 pl-12 pb-12">
               {/* Y Axis */}
               <div className="absolute left-4 top-4 bottom-12 flex flex-col justify-between text-[10px] font-semibold text-white/50">
                   <span>30°</span><span>20°</span><span>10°</span><span>0°</span><span>-10°</span>
               </div>
               <div className="absolute bottom-4 left-12 right-4 flex justify-between text-[10px] font-semibold text-white/50">
                   <span>May</span><span>Jun</span><span>Jul</span><span>Aug</span><span>Sep</span><span>Oct</span><span>Nov</span><span>Dec</span><span>Jan</span><span>Feb</span><span className="px-2 bg-white/10 rounded-sm">Mar</span><span>Apr</span>
               </div>
               
               {/* SVGs for graphs */}
               <svg className="w-full h-full overflow-visible" preserveAspectRatio="none" viewBox="0 0 1000 100">
                  {/* Dashed background lines */}
                  <path d="M0 25 L1000 25" stroke="white" strokeOpacity="0.1" strokeDasharray="4 4" />
                  <path d="M0 50 L1000 50" stroke="white" strokeOpacity="0.1" strokeDasharray="4 4" />
                  <path d="M0 75 L1000 75" stroke="white" strokeOpacity="0.1" strokeDasharray="4 4" />
                  
                  {/* High Temp Area (Red) */}
                  <path d="M0 40 Q 100 20, 200 60 T 400 30 T 600 80 T 800 10 T 1000 40 L1000 100 L0 100 Z" fill="#ef4444" fillOpacity="0.2" />
                  <path d="M0 40 Q 100 20, 200 60 T 400 30 T 600 80 T 800 10 T 1000 40" fill="none" stroke="#ef4444" strokeWidth="2" vectorEffect="non-scaling-stroke" />
                  
                  {/* Low Temp Area (Blue) */}
                  <path d="M0 70 Q 100 50, 200 90 T 400 60 T 600 110 T 800 40 T 1000 70 L1000 100 L0 100 Z" fill="#3b82f6" fillOpacity="0.3" />
                  <path d="M0 70 Q 100 50, 200 90 T 400 60 T 600 110 T 800 40 T 1000 70" fill="none" stroke="#3b82f6" strokeWidth="2" vectorEffect="non-scaling-stroke" />

                  {/* Gray historical curves */}
                  <path d="M0 60 Q 500 10, 1000 60" fill="none" stroke="white" strokeOpacity="0.4" strokeDasharray="4 4" vectorEffect="non-scaling-stroke" />
                  <path d="M0 90 Q 500 40, 1000 90" fill="none" stroke="white" strokeOpacity="0.4" strokeDasharray="4 4" vectorEffect="non-scaling-stroke" />
               </svg>

               {/* Legend Footer */}
               <div className="absolute bottom-16 left-0 w-full flex justify-center gap-6 text-[10px] font-semibold text-white/70">
                   <label className="flex items-center gap-1.5"><input type="checkbox" defaultChecked className="accent-blue-500 rounded-sm" /> <div className="w-4 h-0.5 bg-blue-500" /> Daily low</label>
                   <label className="flex items-center gap-1.5"><input type="checkbox" defaultChecked className="accent-red-500 rounded-sm" /> <div className="w-4 h-0.5 bg-red-500" /> Daily high</label>
                   <label className="flex items-center gap-1.5"><input type="checkbox" defaultChecked className="accent-blue-500 rounded-sm" /> <div className="w-4 h-4 bg-blue-500/30" /> 30 day forecast</label>
                   <label className="flex items-center gap-1.5"><input type="checkbox" defaultChecked className="accent-red-500 rounded-sm" /> <div className="w-4 h-4 rounded-full bg-red-500/20" /> Historical daily</label>
               </div>
            </div>
         </div>

         {/* Climate Info Tables */}
         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-[#1e293b] rounded-xl border border-white/5 p-4">
               <div className="grid grid-cols-3 gap-4 text-xs font-semibold border-b border-white/10 pb-3 mb-3">
                  <div className="text-white/70 capitalize">Climate information</div>
                  <div className="text-white text-center">Last 12 months</div>
                  <div className="text-white text-center">All Years</div>
               </div>
               <div className="space-y-3 text-xs font-bold text-white">
                  <div className="grid grid-cols-3 gap-4 items-center"><div className="flex items-center gap-2"><Thermometer className="h-4 w-4 text-red-500" /> Hottest month</div><div className="text-center font-normal">June</div><div className="text-center font-normal text-white/70">June</div></div>
                  <div className="grid grid-cols-3 gap-4 items-center"><div className="flex items-center gap-2"><Thermometer className="h-4 w-4 text-blue-500" /> Coldest month</div><div className="text-center font-normal">January</div><div className="text-center font-normal text-white/70">January</div></div>
                  <div className="grid grid-cols-3 gap-4 items-center"><div className="flex items-center gap-2"><Droplets className="h-4 w-4 text-blue-400" /> Wettest month</div><div className="text-center font-normal">August</div><div className="text-center font-normal text-white/70">August</div></div>
                  <div className="grid grid-cols-3 gap-4 items-center"><div className="flex items-center gap-2"><Wind className="h-4 w-4 text-slate-400" /> Windiest month</div><div className="text-center font-normal">June</div><div className="text-center font-normal text-white/70">May</div></div>
               </div>
            </div>

            <div className="bg-[#1e293b] rounded-xl border border-white/5 p-4">
               <div className="grid grid-cols-4 gap-4 text-xs font-semibold border-b border-white/10 pb-3 mb-3">
                  <div className="text-white/70 capitalize col-span-1">Daily Summary (Last 12 months)</div>
                  <div className="text-white text-center">Max</div>
                  <div className="text-white text-center">Average</div>
                  <div className="text-white text-center">Min</div>
               </div>
               <div className="space-y-4 text-xs text-white pb-1">
                  <div className="grid grid-cols-4 gap-4 items-center"><div className="font-semibold text-white/90">High temperature (°C)</div><div className="text-center font-bold">29</div><div className="text-center tabular-nums">19</div><div className="text-center tabular-nums">5</div></div>
                  <div className="grid grid-cols-4 gap-4 items-center"><div className="font-semibold text-white/90">Low temperature (°C)</div><div className="text-center font-bold">19</div><div className="text-center tabular-nums">8</div><div className="text-center tabular-nums">-7</div></div>
                  <div className="grid grid-cols-4 gap-4 items-center"><div className="font-semibold text-white/90">Precipitation (cm)</div><div className="text-center font-bold">14.02</div><div className="text-center tabular-nums">0.39</div><div className="text-center tabular-nums">0</div></div>
                  <div className="grid grid-cols-4 gap-4 items-center"><div className="font-semibold text-white/90">Wind (km/h)</div><div className="text-center font-bold">8</div><div className="text-center tabular-nums">4.18</div><div className="text-center tabular-nums">1.5</div></div>
               </div>
            </div>
         </div>
         
      </div>

    </div>
  );
}
