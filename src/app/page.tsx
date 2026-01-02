import { Greeting } from "@/components/dashboard/greeting";
import { QuickCapture } from "@/components/dashboard/quick-capture";
import { Countdown } from "@/components/dashboard/countdown";

import { NewsCard } from "@/components/dashboard/news-card";
import { WeatherCard } from "@/components/dashboard/weather-card";

export default function DashboardPage() {
  return (
    <div className="flex-1 space-y-4 p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <Greeting />
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <div className="col-span-2">
            <QuickCapture />
        </div>
        <div className="col-span-2">
            <Countdown />
        </div>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <div className="col-span-4 grid gap-4 md:grid-cols-2">
            <NewsCard />
            <WeatherCard />
        </div>
        {/* Future Career Wins or Recent Notes could go here in col-span-3 */}
      </div>
    </div>
  );
}
