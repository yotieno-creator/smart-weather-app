import { Droplets, Wind } from 'lucide-react'
import WeatherIcon from './WeatherIcon'
import { getWeatherInfo, toUnit, hhmm } from '../utils/weather'

export default function HourlyForecast({ data, unit }) {
  const h = data.hourly
  const start = Math.max(0, h.time.findIndex((t) => t >= data.current.time.slice(0, 13) + ':00'))
  const idx = Array.from({ length: 24 }, (_, i) => start + i).filter((i) => i < h.time.length)
  return (
    <section className="card" aria-label="Hourly forecast">
      <h2 className="mb-3 text-lg font-semibold">Next 24 hours</h2>
      <ul className="flex gap-3 overflow-x-auto pb-2">
        {idx.map((i) => (
          <li key={h.time[i]} className="flex min-w-[84px] flex-col items-center gap-1 rounded-xl bg-white/10 px-3 py-3 text-sm">
            <span className="text-white/80">{hhmm(h.time[i])}</span>
            <WeatherIcon name={getWeatherInfo(h.weather_code[i], h.is_day[i]).icon} />
            <b className="text-base">{toUnit(h.temperature_2m[i], unit)}°</b>
            <span className="flex items-center gap-1 text-xs"><Droplets size={12} />{h.precipitation_probability[i] ?? 0}%</span>
            <span className="flex items-center gap-1 text-xs"><Wind size={12} />{Math.round(h.wind_speed_10m[i])}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
