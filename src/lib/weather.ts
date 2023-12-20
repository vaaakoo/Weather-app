import {
  Sun,
  CloudSun,
  Cloud,
  CloudFog,
  CloudDrizzle,
  CloudRain,
  CloudSnow,
  CloudLightning,
  CloudHail,
} from "lucide-react";

export function getWeatherIconAndDescription(code: number) {
  switch (true) {
    case code === 0:
      return { icon: Sun, description: "Clear sky" };
    case code === 1:
      return { icon: CloudSun, description: "Mainly clear" };
    case code === 2:
      return { icon: CloudSun, description: "Partly cloudy" };
    case code === 3:
      return { icon: Cloud, description: "Overcast" };
    case code === 45 || code === 48:
      return { icon: CloudFog, description: "Fog" };
    case code === 51 || code === 53 || code === 55:
      return { icon: CloudDrizzle, description: "Drizzle" };
    case code === 56 || code === 57:
      return { icon: CloudDrizzle, description: "Freezing Drizzle" };
    case code === 61 || code === 63 || code === 65:
      return { icon: CloudRain, description: "Rain" };
    case code === 66 || code === 67:
      return { icon: CloudRain, description: "Freezing Rain" };
    case code === 71 || code === 73 || code === 75:
      return { icon: CloudSnow, description: "Snow" };
    case code === 77:
      return { icon: CloudSnow, description: "Snow grains" };
    case code === 80 || code === 81 || code === 82:
      return { icon: CloudRain, description: "Rain showers" };
    case code === 85 || code === 86:
      return { icon: CloudSnow, description: "Snow showers" };
    case code === 95:
      return { icon: CloudLightning, description: "Thunderstorm" };
    case code === 96 || code === 99:
      return { icon: CloudHail, description: "Thunderstorm with hail" };
    default:
      return { icon: Sun, description: "Unknown" };
  }
}
