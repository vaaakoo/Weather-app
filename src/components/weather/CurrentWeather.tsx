"use client";

import { motion } from "framer-motion";
import { MapPin, Sunrise, Sunset } from "lucide-react";
import { CurrentWeather as CurrentWeatherType, DailyForecast, Location, Unit } from "@/types/weather";
import { getWeatherIconAndDescription } from "@/lib/weather";
import { format, parseISO } from "date-fns";

interface Props {
  data: CurrentWeatherType;
  daily: DailyForecast;
  location: Location;
  unit: Unit;
}

export function CurrentWeather({ data, daily, location, unit }: Props) {
  const { icon: Icon, description } = getWeatherIconAndDescription(data.weather_code);
  const tempUnit = unit === "celsius" ? "°C" : "°F";

  const isDay = data.is_day === 1;

  // Dynamic Background based on time and weather
  const bgGradient = isDay
    ? "from-blue-500/80 via-blue-400/60 to-blue-300/40"
    : "from-indigo-900/80 via-purple-900/60 to-slate-900/40";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="relative w-full rounded-[2rem] overflow-hidden shadow-2xl glass-card group"
    >
      {/* Dynamic Background */}
      <div className={`absolute inset-0 bg-gradient-to-br ${bgGradient} opacity-30 dark:opacity-50 transition-colors duration-1000`} />
      <div className="absolute inset-0 bg-[url('/noise.png')] opacity-[0.03] mix-blend-overlay" />

      <div className="relative p-8 md:p-10 flex flex-col h-full min-h-[400px] justify-between">
        <div className="flex justify-between items-start">
          <div>
            <div className="flex items-center text-foreground/80 mb-2 font-medium">
              <MapPin className="w-5 h-5 mr-1.5" />
              <span className="text-lg tracking-tight">
                {location.name}{location.admin1 ? `, ${location.admin1}` : ""}
              </span>
            </div>
            <p className="text-sm text-muted-foreground/80 font-medium ml-1">
              {format(new Date(), "EEEE, d MMM yyyy")}
            </p>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-8 mt-12">
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <motion.div 
              className="flex items-start"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2, type: "spring" }}
            >
              <div className="text-8xl md:text-9xl font-bold tracking-tighter drop-shadow-sm">
                {Math.round(data.temperature_2m)}
              </div>
              <span className="text-4xl md:text-5xl font-semibold mt-4 text-foreground/70">{tempUnit}</span>
            </motion.div>
            <p className="text-xl md:text-2xl font-medium text-foreground/90 capitalize mt-2 drop-shadow-sm">
              {description}
            </p>
            <p className="text-md text-foreground/70 mt-1 font-medium">
              Feels like {Math.round(data.apparent_temperature)}{tempUnit}
            </p>
          </div>

          <motion.div
            initial={{ scale: 0.8, rotate: -10 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{
              type: "spring",
              stiffness: 200,
              damping: 15,
              delay: 0.3,
            }}
            className="relative"
          >
            <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full" />
            <Icon className="w-40 h-40 md:w-48 md:h-48 text-foreground drop-shadow-2xl relative z-10" strokeWidth={1.5} />
          </motion.div>
        </div>

        {/* Sunrise / Sunset */}
        {daily.sunrise && daily.sunset && (
          <div className="mt-8 flex items-center justify-center md:justify-start gap-6 border-t border-white/10 pt-6">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-full bg-amber-500/10 text-amber-500">
                <Sunrise className="w-5 h-5" />
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Sunrise</span>
                <span className="font-medium">{format(parseISO(daily.sunrise[0]), "HH:mm")}</span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-full bg-orange-500/10 text-orange-500">
                <Sunset className="w-5 h-5" />
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Sunset</span>
                <span className="font-medium">{format(parseISO(daily.sunset[0]), "HH:mm")}</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
}
