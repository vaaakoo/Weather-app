"use client";

import { useWeatherStore } from "@/store/useWeatherStore";
import { SearchCommand } from "../weather/SearchCommand";
import { CloudRain, Navigation } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";
import { Button } from "@/components/ui/button";

export function Header() {
  const { unit, setUnit } = useWeatherStore();

  const handleCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          // Open-Meteo reverse geocoding is limited.
          // But we can just set the coordinates and let the weather dashboard handle it.
          // Or we can use a reverse geocoding API.
          // For now, let's just set the location with coordinates.
          useWeatherStore.getState().setLocation({
            id: Date.now(),
            name: "Current Location",
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
            country: "",
            timezone: "auto",
          });
        },
        (error) => {
          console.error("Error getting location:", error);
        }
      );
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/5 dark:border-white/10 glass">
      <div className="container flex h-16 items-center justify-between px-4 md:px-8 max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-primary/10 rounded-xl">
            <CloudRain className="h-5 w-5 text-primary" />
          </div>
          <span className="font-bold text-lg hidden sm:inline-block tracking-tight">
            WeatherPro
          </span>
        </div>
        
        <div className="flex-1 flex justify-center px-4 max-w-xl">
          <SearchCommand />
        </div>

        <div className="flex items-center gap-3">
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={handleCurrentLocation}
            className="rounded-full w-9 h-9 border border-black/5 dark:border-white/10 bg-background/50"
            title="Use Current Location"
          >
            <Navigation className="h-4 w-4" />
          </Button>

          <button
            onClick={() => setUnit(unit === "celsius" ? "fahrenheit" : "celsius")}
            className="flex items-center justify-center w-12 h-9 rounded-full border border-black/5 dark:border-white/10 bg-background/50 backdrop-blur-md text-sm font-semibold transition-colors hover:bg-muted"
          >
            {unit === "celsius" ? "°C" : "°F"}
          </button>
          
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
