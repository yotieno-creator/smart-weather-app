import { Droplets } from 'lucide-react'
import WeatherIcon from './WeatherIcon'
import { getWeatherInfo, toUnit, dayName, dateLabel } from '../utils/weather'

export default function DailyForecast({ data, unit }) {
  const d = data.daily
  return (
    <section className="card" aria-label="Five-day forecast">
      <h2 className="mb-3 text-lg font-semibold">5-day forecast</h2>
      <ul className="divide-y divide-white/15">
        {d.time.map((t, i) => {
          const info = getWeatherInfo(d.weather_code[i])
          return (
            <li key={t} className="grid grid-cols-[80px_1fr_auto] items-center gap-3 py-3 sm:grid-cols-[100px_1fr_70px_110px]">
              <span><b>{i === 0 ? 'Today' : dayName(t)}</b><span className="block text-xs text-white/70">{dateLabel(t)}</span></span>
              <span className="flex items-center gap-2"><WeatherIcon name={info.icon} /><span className="hidden text-sm sm:inline">{info.label}</span></span>
              <span className="hidden items-center gap-1 text-sm sm:flex"><Droplets size={14} />{d.precipitation_probability_max[i] ?? 0}%</span>
              <span className="text-right"><b>{toUnit(d.temperature_2m_max[i], unit)}°</b> <span className="text-white/70">{toUnit(d.temperature_2m_min[i], unit)}°</span></span>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
