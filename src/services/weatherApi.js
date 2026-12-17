const GEO = 'https://geocoding-api.open-meteo.com/v1/search'
const FORECAST = 'https://api.open-meteo.com/v1/forecast'
const REVERSE = 'https://api.bigdatacloud.net/data/reverse-geocode-client'

async function getJson(url, signal) {
  const res = await fetch(url, { signal })
  if (!res.ok) throw new Error(`Request failed (${res.status})`)
  return res.json()
}

export async function searchCities(name, signal) {
  const data = await getJson(`${GEO}?name=${encodeURIComponent(name)}&count=6&language=en&format=json`, signal)
  return (data.results || []).map((r) => ({
    id: `${r.latitude.toFixed(2)},${r.longitude.toFixed(2)}`,
    name: r.name,
    region: r.admin1 || '',
    country: r.country || '',
    latitude: r.latitude,
    longitude: r.longitude,
    timezone: r.timezone,
  }))
}

// All temperatures are requested in Celsius; the UI converts to Fahrenheit.
export async function getForecast(lat, lon, signal) {
  const p = new URLSearchParams({
    latitude: lat,
    longitude: lon,
    timezone: 'auto',
    forecast_days: 5,
    current: 'temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,surface_pressure,wind_speed_10m,wind_direction_10m,visibility,is_day',
    hourly: 'temperature_2m,precipitation_probability,weather_code,wind_speed_10m,is_day',
    daily: 'weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,sunrise,sunset',
  })
  const data = await getJson(`${FORECAST}?${p}`, signal)
  if (!data.current || !data.hourly || !data.daily) throw new Error('Unexpected response from weather service')
  return data
}

export async function reverseGeocode(lat, lon) {
  try {
    const d = await getJson(`${REVERSE}?latitude=${lat}&longitude=${lon}&localityLanguage=en`)
    return { name: d.city || d.locality || 'Your location', region: d.principalSubdivision || '', country: d.countryName || '' }
  } catch {
    return { name: 'Your location', region: '', country: '' }
  }
}
