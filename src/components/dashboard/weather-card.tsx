"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CloudSun, Loader2, MapPin } from "lucide-react"
import { useEffect, useState } from "react"

interface WeatherData {
  main: {
    temp: number
    humidity: number
    feels_like: number
  }
  weather: {
    main: string
    description: string
    icon: string
  }[]
  name: string
}

export function WeatherCard() {
  const [weather, setWeather] = useState<WeatherData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!navigator.geolocation) {
      setError("Geolocation not supported")
      setLoading(false)
      return
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const { latitude, longitude } = position.coords
          // Note: using an internal API route to hide key would be better, but for this demo 
          // we are fetching client side. If env var is private, this will fail unless we make a route.
          // Trying /api/weather approach is safer.
          const res = await fetch(`/api/weather?lat=${latitude}&lon=${longitude}`)
          if (!res.ok) throw new Error("Failed to fetch weather")
          const data = await res.json()
          setWeather(data)
        } catch (err) {
          setError("Failed to load weather")
        } finally {
          setLoading(false)
        }
      },
      (err) => {
        setError("Location access denied")
        setLoading(false)
      }
    )
  }, [])

  return (
    <Card className="col-span-2 md:col-span-1 h-[300px]">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base">
          <CloudSun className="h-4 w-4" />
          Current Weather
        </CardTitle>
      </CardHeader>
      <CardContent className="flex h-[200px] flex-col items-center justify-center p-6 text-center">
        {loading ? (
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        ) : error ? (
          <div className="text-sm text-red-500">{error}</div>
        ) : weather ? (
          <div className="space-y-2">
            <div className="flex items-center justify-center gap-2 text-muted-foreground text-sm">
                <MapPin className="h-4 w-4" />
                {weather.name}
            </div>
            <div className="text-5xl font-bold tracking-tighter">
              {Math.round(weather.main.temp)}°C
            </div>
            <div className="text-xl font-medium capitalize text-muted-foreground">
              {weather.weather[0].description}
            </div>
            <div className="grid grid-cols-2 gap-4 pt-4 text-xs text-muted-foreground">
                <div className="flex flex-col">
                    <span className="font-semibold">Feels Like</span>
                    <span>{Math.round(weather.main.feels_like)}°C</span>
                </div>
                 <div className="flex flex-col">
                    <span className="font-semibold">Humidity</span>
                    <span>{weather.main.humidity}%</span>
                </div>
            </div>
          </div>
        ) : null}
      </CardContent>
    </Card>
  )
}
