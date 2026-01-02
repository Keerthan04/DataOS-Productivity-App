import { NextResponse } from "next/server"

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const lat = searchParams.get("lat")
  const lon = searchParams.get("lon")
  const apiKey = process.env.WEATHER_API_KEY // OpenWeatherMap API Key

  if (!lat || !lon) {
    return NextResponse.json({ error: "Latitude and Longitude required" }, { status: 400 })
  }

  if (!apiKey) {
      return NextResponse.json({ error: "Weather API Key missing" }, { status: 500 })
  }

  try {
    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`
    )
    
    if (!res.ok) {
        throw new Error("Weather API failed")
    }

    const data = await res.json()
    return NextResponse.json(data)
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch weather" }, { status: 500 })
  }
}
