"use client";

import { useQuery } from "@tanstack/react-query";
import { useWeatherStore } from "@/store/useWeatherStore";
import { getWeatherData } from "@/services/weather";
import { CurrentWeather } from "./CurrentWeather";
import { WeatherDetails } from "./WeatherDetails";
import { HourlyForecast } from "./HourlyForecast";
import { DailyForecast } from "./DailyForecast";
import { Skeleton } from "@/components/ui/skeleton";

export function WeatherDashboard() {
  const { location, unit } = useWeatherStore();

  const { data, isLoading, error } = useQuery({
    queryKey: ["weather", location.latitude, location.longitude, unit],
    queryFn: () => getWeatherData(location.latitude, location.longitude, unit),
  });

  if (isLoading) {
    return <DashboardSkeleton />;
  }

  if (error || !data) {
    return (
      <div className="flex items-center justify-center h-96 text-destructive">
        Failed to load weather data. Please try again.
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-8 max-w-7xl mx-auto w-full px-4 md:px-8 py-8">
      {/* Hero Section */}
      <div className="w-full">
        <CurrentWeather 
          data={data.current} 
          daily={data.daily}
          location={location} 
          unit={unit} 
        />
      </div>

      <div className="grid gap-8 lg:grid-cols-3 xl:grid-cols-4">
        {/* Left Column - Details & Forecast */}
        <div className="lg:col-span-1 flex flex-col gap-8">
          <WeatherDetails data={data} unit={unit} />
          <DailyForecast data={data.daily} timezone={data.timezone} unit={unit} />
        </div>

        {/* Right Column - Hourly & Charts */}
        <div className="lg:col-span-2 xl:col-span-3 flex flex-col gap-8">
          <HourlyForecast data={data.hourly} timezone={data.timezone} unit={unit} />
          {/* We could add more specific charts here if needed */}
        </div>
      </div>
    </div>
  );
}

function DashboardSkeleton() {
  return (
    <div className="flex flex-col gap-8 max-w-7xl mx-auto w-full px-4 md:px-8 py-8">
      {/* Hero Skeleton */}
      <Skeleton className="h-[400px] w-full rounded-[2rem]" />

      <div className="grid gap-8 lg:grid-cols-3 xl:grid-cols-4">
        {/* Left Column Skeleton */}
        <div className="lg:col-span-1 flex flex-col gap-8">
          <div className="grid grid-cols-2 gap-4">
            <Skeleton className="h-[100px] rounded-2xl" />
            <Skeleton className="h-[100px] rounded-2xl" />
            <Skeleton className="h-[100px] rounded-2xl" />
            <Skeleton className="h-[100px] rounded-2xl" />
          </div>
          <Skeleton className="h-[400px] rounded-[2.5rem]" />
        </div>

        {/* Right Column Skeleton */}
        <div className="lg:col-span-2 xl:col-span-3">
          <Skeleton className="h-[600px] rounded-[2.5rem]" />
        </div>
      </div>
    </div>
  );
}
