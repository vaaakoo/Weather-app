"use client";

import { motion } from "framer-motion";
import { 
  Droplets, 
  Wind, 
  Umbrella, 
  Thermometer, 
  Sun, 
  Gauge, 
  Eye 
} from "lucide-react";
import { WeatherData, Unit } from "@/types/weather";
import { Card } from "@/components/ui/card";

interface Props {
  data: WeatherData;
  unit: Unit;
}

export function WeatherDetails({ data, unit }: Props) {
  const current = data.current;
  const hourly = data.hourly;
  const daily = data.daily;
  
  const speedUnit = unit === "celsius" ? "km/h" : "mph";
  const precipUnit = unit === "celsius" ? "mm" : "in";
  const tempUnit = unit === "celsius" ? "°C" : "°F";

  const details = [
    {
      label: "Feels Like",
      value: `${Math.round(current.apparent_temperature)}${tempUnit}`,
      icon: Thermometer,
      color: "text-orange-500",
      bg: "bg-orange-500/10",
    },
    {
      label: "Humidity",
      value: `${current.relative_humidity_2m}%`,
      icon: Droplets,
      color: "text-blue-500",
      bg: "bg-blue-500/10",
    },
    {
      label: "Wind Speed",
      value: `${Math.round(current.wind_speed_10m)} ${speedUnit}`,
      icon: Wind,
      color: "text-teal-500",
      bg: "bg-teal-500/10",
    },
    {
      label: "UV Index",
      value: daily.uv_index_max ? Math.round(daily.uv_index_max[0]) : "N/A",
      icon: Sun,
      color: "text-yellow-500",
      bg: "bg-yellow-500/10",
    },
    {
      label: "Precipitation",
      value: `${current.precipitation} ${precipUnit}`,
      icon: Umbrella,
      color: "text-indigo-500",
      bg: "bg-indigo-500/10",
    },
    {
      label: "Pressure",
      value: current.surface_pressure ? `${Math.round(current.surface_pressure)} hPa` : "N/A",
      icon: Gauge,
      color: "text-purple-500",
      bg: "bg-purple-500/10",
    },
    {
      label: "Visibility",
      value: hourly.visibility ? `${(hourly.visibility[0] / 1000).toFixed(1)} km` : "N/A",
      icon: Eye,
      color: "text-sky-500",
      bg: "bg-sky-500/10",
    },
  ];

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 10 },
    show: { opacity: 1, y: 0 },
  };

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="grid grid-cols-2 gap-4"
    >
      {details.map((detail, i) => (
        <motion.div key={i} variants={item} className={i === details.length - 1 && details.length % 2 !== 0 ? "col-span-2" : ""}>
          <Card className="p-4 flex flex-col gap-2 rounded-2xl border-none bg-muted/40 backdrop-blur-sm hover:bg-muted/60 transition-colors cursor-default group">
            <div className="flex items-center gap-2 text-sm text-muted-foreground font-medium group-hover:text-foreground transition-colors">
              <div className={`p-2 rounded-full ${detail.bg}`}>
                <detail.icon className={`w-4 h-4 ${detail.color}`} />
              </div>
              {detail.label}
            </div>
            <div className="text-xl font-bold tracking-tight">
              {detail.value}
            </div>
          </Card>
        </motion.div>
      ))}
    </motion.div>
  );
}
