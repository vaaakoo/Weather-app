import { Location, WeatherData } from "@/types/weather";

const GEOCODING_API = "https://geocoding-api.open-meteo.com/v1/search";
const WEATHER_API = "https://api.open-meteo.com/v1/forecast";

export async function searchLocations(query: string): Promise<Location[]> {
  if (!query || query.length < 2) return [];
  const res = await fetch(`${GEOCODING_API}?name=${encodeURIComponent(query)}&count=5&language=en&format=json`);
  if (!res.ok) throw new Error("Failed to fetch locations");
  const data = await res.json();
  return data.results || [];
}

export async function getWeatherData(
  lat: number,
  lon: number,
  unit: "celsius" | "fahrenheit" = "celsius"
): Promise<WeatherData> {
  const temperatureUnit = unit === "fahrenheit" ? "fahrenheit" : "celsius";
  const windSpeedUnit = unit === "fahrenheit" ? "mph" : "kmh";
  const precipitationUnit = unit === "fahrenheit" ? "inch" : "mm";

  const url = `${WEATHER_API}?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m,is_day,surface_pressure&hourly=temperature_2m,weather_code,visibility,uv_index&daily=weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,uv_index_max&timezone=auto&temperature_unit=${temperatureUnit}&wind_speed_unit=${windSpeedUnit}&precipitation_unit=${precipitationUnit}`;

  const res = await fetch(url);
  if (!res.ok) throw new Error("Failed to fetch weather data");
  return res.json();
}
