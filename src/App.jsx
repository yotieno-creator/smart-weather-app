import { useState, useEffect, useCallback } from 'react'
import useLocalStorage from './hooks/useLocalStorage'
import { getForecast, reverseGeocode } from './services/weatherApi'
import { getWeatherInfo, themes } from './utils/weather'
import Header from './components/Header'
import SearchBar from './components/SearchBar'
import CurrentWeather from './components/CurrentWeather'
import WeatherDetails from './components/WeatherDetails'
import HourlyForecast from './components/HourlyForecast'
import DailyForecast from './components/DailyForecast'
import Favourites from './components/Favourites'
import { Skeleton, ErrorMessage } from './components/States'

const DEFAULT = { id: '-1.29,36.82', name: 'Nairobi', region: 'Nairobi County', country: 'Kenya', latitude: -1.2921, longitude: 36.8219 }

export default function App() {
  const [unit, setUnit] = useLocalStorage('wx-unit', 'C')
  const [favourites, setFavourites] = useLocalStorage('wx-favourites', [])
  const [location, setLocation] = useLocalStorage('wx-last-location', DEFAULT)
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [geoError, setGeoError] = useState('')
  const [locating, setLocating] = useState(false)
  const [retry, setRetry] = useState(0)

  // Fetch the forecast whenever the selected location changes.
  useEffect(() => {
    const ctrl = new AbortController()
    setLoading(true)
    setError('')
    getForecast(location.latitude, location.longitude, ctrl.signal)
      .then((d) => { setData(d); setLoading(false) })
      .catch((e) => {
        if (e.name === 'AbortError') return
        setError('Could not load weather data. Check your connection and try again.')
        setLoading(false)
      })
    return () => ctrl.abort()
  }, [location, retry])

  const locate = useCallback(() => {
    setGeoError('')
    if (!navigator.geolocation) { setGeoError('Your browser does not support location detection.'); return }
    setLocating(true)
    navigator.geolocation.getCurrentPosition(
      async ({ coords }) => {
        const place = await reverseGeocode(coords.latitude, coords.longitude)
        setLocation({ id: `${coords.latitude.toFixed(2)},${coords.longitude.toFixed(2)}`, ...place, latitude: coords.latitude, longitude: coords.longitude })
        setLocating(false)
      },
      (err) => {
        setLocating(false)
        setGeoError(
          err.code === 1 ? 'Location permission was denied. Allow access in your browser settings or search for a city instead.'
          : err.code === 2 ? 'Your location is unavailable right now. Try again or search for a city.'
          : 'Location detection timed out. Try again or search for a city.'
        )
      },
      { timeout: 10000 }
    )
  }, [setLocation])

  const isFav = favourites.some((f) => f.id === location.id)
  const toggleFav = () => setFavourites(isFav ? favourites.filter((f) => f.id !== location.id) : [...favourites, location])

  const c = data?.current
  const theme = c ? getWeatherInfo(c.weather_code, c.is_day).theme : 'clear'

  return (
    <div className={`min-h-screen bg-gradient-to-br ${themes[theme]} transition-colors duration-700`}>
      <main className="mx-auto max-w-4xl space-y-4 px-4 py-6">
        <Header unit={unit} onUnit={setUnit} onLocate={locate} locating={locating} />
        <SearchBar onSelect={setLocation} />
        {geoError && <p role="alert" className="rounded-xl bg-amber-200/90 px-4 py-3 text-sm text-slate-900">{geoError}</p>}
        <Favourites favourites={favourites} activeId={location.id} onSelect={setLocation} onRemove={(id) => setFavourites(favourites.filter((f) => f.id !== id))} />
        {loading ? <Skeleton /> : error ? <ErrorMessage message={error} onRetry={() => setRetry((r) => r + 1)} /> : data && (
          <>
            <CurrentWeather location={location} data={data} unit={unit} isFav={isFav} onToggleFav={toggleFav} />
            <WeatherDetails data={data} unit={unit} />
            <HourlyForecast data={data} unit={unit} />
            <DailyForecast data={data} unit={unit} />
          </>
        )}
        <footer className="pb-4 text-center text-xs text-white/70">Weather data by Open-Meteo.com</footer>
      </main>
    </div>
  )
}
