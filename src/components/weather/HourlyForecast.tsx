"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from "recharts";
import { HourlyForecast as HourlyForecastType, Unit } from "@/types/weather";
import { getWeatherIconAndDescription } from "@/lib/weather";
import { Card } from "@/components/ui/card";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { format, parseISO, startOfDay, addDays, isSameDay } from "date-fns";

interface Props {
  data: HourlyForecastType;
  timezone: string;
  unit: Unit;
}

export function HourlyForecast({ data, timezone, unit }: Props) {
  const [selectedDate, setSelectedDate] = useState<Date>(
    startOfDay(parseISO(data.time[0]))
  );

  const tempUnit = unit === "celsius" ? "°" : "°";

  // Generate the next 7 days for the selector
  const days = useMemo(() => Array.from({ length: 7 }).map((_, i) =>
    addDays(startOfDay(parseISO(data.time[0])), i)
  ), [data.time]);

  // Filter hourly data for the selected day
  const filteredHours = useMemo(() => data.time
    .map((time, index) => ({
      time,
      temp: Math.round(data.temperature_2m[index]),
      code: data.weather_code[index],
      displayTime: format(parseISO(time), "HH:mm"),
    }))
    .filter((hour) => isSameDay(parseISO(hour.time), selectedDate)), [data.time, data.temperature_2m, data.weather_code, selectedDate]);

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const hour = filteredHours.find(h => h.displayTime === payload[0].payload.displayTime);
      const { icon: Icon, description } = getWeatherIconAndDescription(hour?.code || 0);
      
      return (
        <div className="bg-background/90 backdrop-blur-md border border-white/10 p-3 rounded-xl shadow-xl">
          <p className="text-xs font-bold text-muted-foreground mb-2">{payload[0].payload.displayTime}</p>
          <div className="flex items-center gap-2">
            <Icon className="w-5 h-5 text-primary" />
            <span className="text-lg font-bold">{payload[0].value}{tempUnit}</span>
          </div>
          <p className="text-[10px] text-muted-foreground mt-1 capitalize">{description}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <Card className="p-8 rounded-[2.5rem] border-none glass-card overflow-hidden">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <h3 className="font-bold text-xl tracking-tight">Hourly Forecast</h3>
        
        <ScrollArea className="w-full md:w-auto whitespace-nowrap">
          <div className="flex w-max space-x-2 px-1">
            {days.map((day, i) => (
              <button
                key={i}
                onClick={() => setSelectedDate(day)}
                className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                  isSameDay(day, selectedDate)
                    ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20"
                    : "bg-muted/50 hover:bg-muted text-muted-foreground hover:text-foreground"
                }`}
              >
                {i === 0 ? "Today" : format(day, "EEE")}
              </button>
            ))}
          </div>
          <ScrollBar orientation="horizontal" className="hidden" />
        </ScrollArea>
      </div>

      <div className="h-[250px] w-full -ml-4">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={filteredHours}>
            <defs>
              <linearGradient id="colorTemp" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--color-primary)" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="var(--color-primary)" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
            <XAxis 
              dataKey="displayTime" 
              axisLine={false}
              tickLine={false}
              tick={{ fill: 'var(--color-muted-foreground)', fontSize: 11, fontWeight: 500 }}
              interval={2}
            />
            <YAxis 
              hide 
              domain={['dataMin - 2', 'dataMax + 2']}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ stroke: 'rgba(255,255,255,0.1)', strokeWidth: 1 }} />
            <Area 
              type="monotone" 
              dataKey="temp" 
              stroke="var(--color-primary)" 
              strokeWidth={3}
              fillOpacity={1} 
              fill="url(#colorTemp)" 
              animationDuration={1500}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <ScrollArea className="w-full whitespace-nowrap mt-4">
        <div className="flex w-max space-x-6 px-1 py-4">
          <AnimatePresence mode="popLayout">
            {filteredHours.map((hour, i) => {
              const { icon: Icon } = getWeatherIconAndDescription(hour.code);
              return (
                <motion.div
                  key={hour.time}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ delay: i * 0.02 }}
                  className="flex flex-col items-center min-w-[45px]"
                >
                  <span className="text-[10px] text-muted-foreground font-bold mb-3 uppercase tracking-tighter">
                    {hour.displayTime}
                  </span>
                  <div className="p-2 rounded-xl bg-background/40 mb-2">
                    <Icon className="w-6 h-6 text-foreground/80" />
                  </div>
                  <span className="text-sm font-bold">
                    {hour.temp}{tempUnit}
                  </span>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
        <ScrollBar orientation="horizontal" />
      </ScrollArea>
    </Card>
  );
}
