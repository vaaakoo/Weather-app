"use client";

import { motion } from "framer-motion";
import { DailyForecast as DailyForecastType, Unit } from "@/types/weather";
import { getWeatherIconAndDescription } from "@/lib/weather";
import { Card } from "@/components/ui/card";
import { format, parseISO } from "date-fns";

interface Props {
  data: DailyForecastType;
  timezone: string;
  unit: Unit;
}

export function DailyForecast({ data, timezone, unit }: Props) {
  const tempUnit = unit === "celsius" ? "°" : "°";

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, x: -10 },
    show: { opacity: 1, x: 0 },
  };

  return (
    <Card className="p-8 rounded-[2.5rem] border-none glass-card">
      <div className="flex items-center justify-between mb-8">
        <h3 className="font-bold text-xl tracking-tight">7-Day Forecast</h3>
      </div>
      
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="flex flex-col gap-2"
      >
        {data.time.map((time, i) => {
          const { icon: Icon, description } = getWeatherIconAndDescription(data.weather_code[i]);
          const date = parseISO(time);
          
          return (
            <motion.div
              key={time}
              variants={item}
              className="group flex items-center justify-between p-4 rounded-2xl hover:bg-primary/5 transition-all duration-300 cursor-default"
            >
              <div className="flex flex-col w-[100px]">
                <span className="text-sm font-bold text-foreground">
                  {i === 0 ? "Today" : format(date, "EEEE")}
                </span>
                <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
                  {format(date, "MMM d")}
                </span>
              </div>
              
              <div className="flex flex-1 items-center justify-center gap-3">
                <div className="p-2 rounded-xl bg-background/50 group-hover:bg-background transition-colors">
                  <Icon className="w-6 h-6 text-foreground/80" />
                </div>
                <span className="text-xs font-semibold text-muted-foreground hidden lg:inline-block capitalize w-[100px] text-center">
                  {description}
                </span>
              </div>
              
              <div className="flex items-center justify-end gap-6 w-[100px]">
                <div className="flex flex-col items-end">
                  <span className="text-sm font-black tracking-tighter">
                    {Math.round(data.temperature_2m_max[i])}{tempUnit}
                  </span>
                  <span className="text-[10px] font-bold text-muted-foreground uppercase">
                    High
                  </span>
                </div>
                <div className="flex flex-col items-end opacity-60">
                  <span className="text-sm font-bold tracking-tighter">
                    {Math.round(data.temperature_2m_min[i])}{tempUnit}
                  </span>
                  <span className="text-[10px] font-bold text-muted-foreground uppercase">
                    Low
                  </span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </Card>
  );
}
