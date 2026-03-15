import { cn } from "@/lib/utils";
import { getWeatherDetails, formatDay } from "@/lib/weather-utils";
import { ChevronRight, List } from "lucide-react";

interface ForecastRibbonProps {
  weather: any;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  selectedDayIndex: number;
  setSelectedDayIndex: (index: number) => void;
}

export function ForecastRibbon({ 
  weather, 
  activeTab, 
  setActiveTab, 
  selectedDayIndex, 
  setSelectedDayIndex 
}: ForecastRibbonProps) {
  
  if (!weather?.daily) return null;

  const tabs = ["Hourly", "Overview", "Precipitation", "Wind", "Air Quality", "Humidity", "Cloud cover", "Pressure", "UV", "Visibility", "Feels like"];

  return (
    <div className="mt-8 space-y-6">
      
      {/* Scrollable Tabs Row */}
      <div className="flex items-center justify-between">
        <div className="flex gap-2 overflow-x-auto scrollbar-hide flex-1 pb-2 mr-4">
          {tabs.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab.toLowerCase())}
              className={cn(
                "px-5 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-colors",
                activeTab === tab.toLowerCase() 
                  ? "bg-[#fcd34d] text-black" 
                  : "bg-[#1e293b] text-white/70 hover:bg-white/10 hover:text-white"
              )}
            >
              {tab}
            </button>
          ))}
        </div>
        
        {/* View Toggles */}
        <div className="flex items-center gap-2 border border-white/10 p-1 rounded-md bg-[#1e293b] shrink-0">
          <button className="flex items-center gap-1.5 px-3 py-1.5 bg-white/10 rounded font-semibold text-xs text-white">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 3H3v18h18V3zM9 21v-9H3M21 12H9M21 12l-6-6M9 12l6 6"/></svg>
            Chart
          </button>
          <button className="flex items-center gap-1.5 px-3 py-1.5 hover:bg-white/5 rounded font-medium text-xs text-white/60 transition-colors">
            <List className="h-3.5 w-3.5" />
            List
          </button>
        </div>
      </div>

      {/* Horizontal Daily Ribbon */}
      <div className="relative group">
        <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-4 snap-x">
          {/* Mock Yesterday for layout matching */}
          <button className="shrink-0 w-28 h-32 bg-[#1e293b] rounded-xl flex flex-col items-center justify-center gap-2 p-4 cursor-default snap-start opacity-70">
            <div className="flex justify-between w-full text-xs font-semibold text-white/50 mb-1">
              <span>{parseInt(weather.daily.time[0].split('-')[2]) - 1}</span>
              <span>Yesterday</span>
            </div>
            {/* Hardcoded yesterday icon/temp for visual completeness */}
            <svg className="h-8 w-8 text-white/50" fill="currentColor" viewBox="0 0 24 24"><path d="M17.5 19C19.9853 19 22 16.9853 22 14.5C22 12.1325 20.1754 10.2045 17.8596 10.015L17.8437 10C17.3787 6.05929 13.9892 3 9.875 3C5.52476 3 2 6.58172 2 10.875C2 12.5457 2.50285 14.1167 3.39958 15.4214M17 19H7.5C4.46243 19 2 16.5376 2 13.5C2 10.4624 4.46243 8 7.5 8C8.16335 8 8.81057 8.11746 9.42125 8.35147M17 19H12M17 19V14"/></svg>
            <div className="flex items-center gap-3">
              <span className="text-lg font-bold text-white/70">21°</span>
              <span className="text-sm font-medium text-white/40">6°</span>
            </div>
          </button>

          {weather.daily.time.slice(0, 10).map((dateStr: string, index: number) => {
            const date = new Date(dateStr);
            const dayNum = date.getDate();
            const dayName = index === 0 ? "Today" : formatDay(dateStr);
            const dState = getWeatherDetails(weather.daily.weather_code[index], 1);
            const DIcon = dState.icon;
            
            return (
              <button
                key={dateStr}
                onClick={() => setSelectedDayIndex(index)}
                className={cn(
                  "shrink-0 w-28 h-32 rounded-xl flex flex-col items-center justify-center gap-2 p-4 transition-all snap-start",
                  selectedDayIndex === index
                    ? "bg-[#111827] border-2 border-[#fcd34d]"
                    : "bg-[#1e293b] border border-white/5 hover:bg-white/10"
                )}
              >
                <div className={cn(
                  "flex justify-between w-full text-xs font-semibold mb-1",
                   selectedDayIndex === index ? "text-white" : "text-white/70"
                )}>
                  <span>{dayNum}</span>
                  <span>{dayName}</span>
                </div>
                
                {/* Weather icon with conditional styling for today */}
                <div className="relative">
                   <DIcon className={cn("h-8 w-8 z-10 relative drop-shadow-md", dState.color)} />
                   {index === 0 && dState.desc.includes("cloud") && (
                     <div className="absolute -left-2 top-2 h-6 w-6 bg-orange-400 rounded-full blur-[2px] z-0" />
                   )}
                </div>

                <div className="flex items-center gap-3 mt-1">
                  <span className={cn("text-lg font-bold tabular-nums", selectedDayIndex === index ? "text-white" : "text-white/90")}>
                    {Math.round(weather.daily.temperature_2m_max[index])}°
                  </span>
                  <span className="text-sm font-medium tabular-nums text-white/50">
                    {Math.round(weather.daily.temperature_2m_min[index])}°
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Right Scroll Gradient & Arrow */}
        <div className="absolute right-0 top-0 bottom-4 w-12 bg-gradient-to-l from-[#0f172a] to-transparent pointer-events-none flex items-center justify-end">
          <button className="h-6 w-4 bg-[#1e293b] rounded-l flex items-center justify-center border border-r-0 border-white/10 pointer-events-auto hover:bg-white/10 transition-colors">
            <ChevronRight className="h-3 w-3 text-white" />
          </button>
        </div>
      </div>

    </div>
  );
}
