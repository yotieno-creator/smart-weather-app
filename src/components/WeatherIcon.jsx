import { Sun, Moon, CloudSun, CloudMoon, Cloud, CloudFog, CloudDrizzle, CloudRain, CloudSnow, CloudLightning } from 'lucide-react'

const icons = { Sun, Moon, CloudSun, CloudMoon, Cloud, CloudFog, CloudDrizzle, CloudRain, CloudSnow, CloudLightning }

export default function WeatherIcon({ name, size = 28, className = '' }) {
  const Icon = icons[name] || Cloud
  return <Icon size={size} className={className} aria-hidden="true" />
}
