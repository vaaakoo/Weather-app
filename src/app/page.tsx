import { Header } from "@/components/layout/Header";
import { WeatherDashboard } from "@/components/weather/WeatherDashboard";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background selection:bg-primary/30">
      <Header />
      <main className="flex-1 w-full bg-gradient-to-b from-background to-muted/20">
        <WeatherDashboard />
      </main>
    </div>
  );
}
