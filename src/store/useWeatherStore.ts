import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Location, Unit } from "@/types/weather";

interface WeatherState {
  unit: Unit;
  setUnit: (unit: Unit) => void;
  location: Location;
  setLocation: (location: Location) => void;
}

const DEFAULT_LOCATION: Location = {
  id: 5128581,
  name: "New York",
  latitude: 40.71427,
  longitude: -74.00597,
  country: "United States",
  admin1: "New York",
  timezone: "America/New_York",
};

export const useWeatherStore = create<WeatherState>()(
  persist(
    (set) => ({
      unit: "celsius",
      setUnit: (unit) => set({ unit }),
      location: DEFAULT_LOCATION,
      setLocation: (location) => set({ location }),
    }),
    {
      name: "weather-storage",
    }
  )
);
