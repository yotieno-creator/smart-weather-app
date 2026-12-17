import { Thermometer, Droplets, Wind, Gauge, Eye, CloudRain, Sunrise, Sunset } from 'lucide-react'
import { toUnit, compass, hhmm } from '../utils/weather'

export default function WeatherDetails({ data, unit }) {
  const c = data.current
  const items = [
    [Thermometer, 'Feels like', `${toUnit(c.apparent_temperature, unit)}°${unit}`],
    [Droplets, 'Humidity', `${c.relative_humidity_2m}%`],
    [Wind, 'Wind', `${Math.round(c.wind_speed_10m)} km/h ${compass(c.wind_direction_10m)}`],
    [Gauge, 'Pressure', `${Math.round(c.surface_pressure)} hPa`],
    [Eye, 'Visibility', `${(c.visibility / 1000).toFixed(1)} km`],
    [CloudRain, 'Precipitation', `${c.precipitation} mm`],
    [Sunrise, 'Sunrise', hhmm(data.daily.sunrise[0])],
    [Sunset, 'Sunset', hhmm(data.daily.sunset[0])],
  ]
  return (
    <section className="grid grid-cols-2 gap-3 md:grid-cols-4" aria-label="Weather details">
      {items.map(([Icon, label, value]) => (
        <div key={label} className="card">
          <p className="flex items-center gap-2 text-sm text-white/70"><Icon size={16} /> {label}</p>
          <p className="mt-1 text-xl font-semibold">{value}</p>
        </div>
      ))}
    </section>
  )
}
