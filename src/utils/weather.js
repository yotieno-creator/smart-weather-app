// WMO weather codes -> description, icon and background theme.
const table = [
  [[0], 'Clear sky', 'Sun', 'clear'],
  [[1], 'Mainly clear', 'CloudSun', 'clear'],
  [[2], 'Partly cloudy', 'CloudSun', 'cloudy'],
  [[3], 'Overcast', 'Cloud', 'cloudy'],
  [[45, 48], 'Fog', 'CloudFog', 'fog'],
  [[51, 53, 55, 56, 57], 'Drizzle', 'CloudDrizzle', 'rain'],
  [[61, 63, 65, 66, 67], 'Rain', 'CloudRain', 'rain'],
  [[71, 73, 75, 77], 'Snow', 'CloudSnow', 'snow'],
  [[80, 81, 82], 'Rain showers', 'CloudRain', 'rain'],
  [[85, 86], 'Snow showers', 'CloudSnow', 'snow'],
  [[95, 96, 99], 'Thunderstorm', 'CloudLightning', 'storm'],
]

export function getWeatherInfo(code, isDay = 1) {
  const r = table.find((t) => t[0].includes(code)) || [[], 'Unknown', 'Cloud', 'cloudy']
  let icon = r[2]
  if (!isDay) {
    if (icon === 'Sun') icon = 'Moon'
    if (icon === 'CloudSun') icon = 'CloudMoon'
  }
  return { label: r[1], icon, theme: r[3] === 'clear' && !isDay ? 'night' : r[3] }
}

export const themes = {
  clear: 'from-sky-500 via-sky-400 to-amber-300',
  night: 'from-slate-950 via-indigo-950 to-slate-800',
  cloudy: 'from-slate-500 via-slate-600 to-slate-700',
  fog: 'from-gray-400 via-gray-500 to-gray-600',
  rain: 'from-slate-700 via-slate-800 to-blue-950',
  snow: 'from-sky-300 via-slate-400 to-slate-500',
  storm: 'from-gray-900 via-slate-900 to-purple-950',
}

export const toUnit = (c, unit) => Math.round(unit === 'F' ? (c * 9) / 5 + 32 : c)
export const compass = (deg) => ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'][Math.round(deg / 45) % 8]
export const hhmm = (iso) => iso.slice(11, 16)
export const dayName = (iso) => new Date(iso + 'T12:00:00').toLocaleDateString('en', { weekday: 'short' })
export const dateLabel = (iso) => new Date(iso + 'T12:00:00').toLocaleDateString('en', { day: 'numeric', month: 'short' })
