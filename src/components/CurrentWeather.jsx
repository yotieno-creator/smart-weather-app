import { Star } from 'lucide-react'
import WeatherIcon from './WeatherIcon'
import { getWeatherInfo, toUnit } from '../utils/weather'

export default function CurrentWeather({ location, data, unit, isFav, onToggleFav }) {
  const c = data.current
  const info = getWeatherInfo(c.weather_code, c.is_day)
  const local = new Date().toLocaleString('en', { timeZone: data.timezone, weekday: 'long', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' })
  return (
    <section className="card flex flex-wrap items-center justify-between gap-4 p-6" aria-label="Current weather">
      <div>
        <div className="flex items-center gap-2">
          <h2 className="text-3xl font-bold">{location.name}</h2>
          <button onClick={onToggleFav} aria-label={isFav ? 'Remove from favourites' : 'Add to favourites'} className="rounded-full p-1 hover:bg-white/20">
            <Star size={22} className={isFav ? 'fill-amber-300 text-amber-300' : ''} />
          </button>
        </div>
        <p className="text-white/80">{[location.region, location.country].filter(Boolean).join(', ')}</p>
        <p className="mt-1 text-sm text-white/70">{local}</p>
      </div>
      <div className="flex items-center gap-4">
        <WeatherIcon name={info.icon} size={72} />
        <div>
          <p className="text-7xl font-light leading-none">{toUnit(c.temperature_2m, unit)}°</p>
          <p className="mt-1 text-lg">{info.label}</p>
        </div>
      </div>
    </section>
  )
}
