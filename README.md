# Smart Weather

React + Vite + Tailwind CSS weather app using the free [Open-Meteo](https://open-meteo.com/) APIs.

Features: worldwide city search, current conditions, 24-hour and 5-day forecasts, °C/°F toggle (saved), geolocation, weather-based backgrounds and icons, favourite cities (saved).

## Run locally
```
npm install
npm run dev
```

## Structure
- `src/services` – Open-Meteo geocoding/forecast calls
- `src/utils` – weather code mapping, unit conversion
- `src/hooks` – `useLocalStorage`
- `src/components` – UI pieces

## Deploy (GitHub Pages)
1. Set `base` in `vite.config.js` to `'/<your-repo-name>/'`.
2. Push to `main`, then in the repo go to Settings > Pages and set Source to **GitHub Actions**.
3. The workflow in `.github/workflows/deploy.yml` builds and publishes the site.
