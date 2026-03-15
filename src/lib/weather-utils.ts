import { 
    Sun, 
    Cloud, 
    CloudRain, 
    CloudSnow, 
    CloudLightning, 
    CloudFog, 
    Moon, 
    CloudSun,
    CloudDrizzle,
    Thermometer,
    Droplets,
    Wind,
    Eye,
    Gauge
  } from "lucide-react";
  
  export interface WeatherTheme {
  bgGradient: string;
  accent: string;
  cardBg: string;
  text: string;
  glow: string;
}

export const getWeatherDetails = (code: number, isDay: number = 1) => {
  const isNight = isDay === 0;
  
  const weatherMap: Record<number, { desc: string, icon: any, color: string, theme: WeatherTheme }> = {
    0: { 
      desc: 'Clear sky', 
      icon: isNight ? Moon : Sun, 
      color: isNight ? 'text-indigo-300' : 'text-orange-400',
      theme: {
        bgGradient: isNight ? 'from-[#0f172a] via-[#1e1b4b] to-[#312e81]' : 'from-[#38bdf8] via-[#0ea5e9] to-[#0369a1]',
        accent: isNight ? '#818cf8' : '#fbbf24',
        cardBg: 'bg-white/10',
        text: 'text-white',
        glow: isNight ? 'shadow-[0_0_50px_-12px_rgba(129,140,248,0.3)]' : 'shadow-[0_0_50px_-12px_rgba(251,191,36,0.3)]'
      }
    },
    1: { 
      desc: 'Mainly clear', 
      icon: isNight ? Moon : CloudSun, 
      color: 'text-sky-300',
      theme: {
        bgGradient: isNight ? 'from-[#1e293b] to-[#0f172a]' : 'from-[#7dd3fc] to-[#38bdf8]',
        accent: '#7dd3fc',
        cardBg: 'bg-white/10',
        text: 'text-white',
        glow: 'shadow-blue-500/20'
      }
    },
    2: { 
      desc: 'Partly cloudy', 
      icon: isNight ? Moon : CloudSun, 
      color: 'text-sky-200',
      theme: {
        bgGradient: 'from-[#64748b] via-[#475569] to-[#334155]',
        accent: '#94a3b8',
        cardBg: 'bg-white/10',
        text: 'text-slate-100',
        glow: 'shadow-slate-400/20'
      }
    },
    3: { 
      desc: 'Overcast', 
      icon: Cloud, 
      color: 'text-slate-400',
      theme: {
        bgGradient: 'from-[#475569] to-[#1e293b]',
        accent: '#64748b',
        cardBg: 'bg-white/5',
        text: 'text-slate-300',
        glow: 'shadow-black/40'
      }
    },
    45: { 
      desc: 'Fog', 
      icon: CloudFog, 
      color: 'text-slate-300',
      theme: {
        bgGradient: 'from-[#94a3b8] to-[#475569]',
        accent: '#cbd5e1',
        cardBg: 'bg-white/10',
        text: 'text-slate-200',
        glow: 'shadow-slate-200/10'
      }
    },
    61: { 
      desc: 'Rain', 
      icon: CloudRain, 
      color: 'text-blue-400',
      theme: {
        bgGradient: 'from-[#1e3a8a] via-[#1e40af] to-[#1e1b4b]',
        accent: '#60a5fa',
        cardBg: 'bg-blue-900/20',
        text: 'text-blue-50',
        glow: 'shadow-blue-600/30'
      }
    },
    95: { 
      desc: 'Thunderstorm', 
      icon: CloudLightning, 
      color: 'text-yellow-500',
      theme: {
        bgGradient: 'from-[#1e1b4b] via-[#312e81] to-[#4c1d95]',
        accent: '#fbbf24',
        cardBg: 'bg-purple-900/30',
        text: 'text-purple-50',
        glow: 'shadow-yellow-500/40'
      }
    },
  };

  const defaultTheme: WeatherTheme = {
    bgGradient: 'from-slate-900 to-black',
    accent: '#38bdf8',
    cardBg: 'bg-white/5',
    text: 'text-white',
    glow: 'shadow-none'
  };

  const res = weatherMap[code] || { desc: 'Extreme', icon: Sun, color: 'text-yellow-400', theme: defaultTheme };
  if (!res.theme) res.theme = defaultTheme;
  return res;
};
  
  export const formatTime = (isoString: string) => {
    return new Date(isoString).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };
  
  export const formatDay = (dateString: string) => {
    const options: Intl.DateTimeFormatOptions = { weekday: 'short' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };
