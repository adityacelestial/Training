// api.js — Weather API module
// Uses Open-Meteo (free, no API key) + Geocoding API

const GEO_BASE = 'https://geocoding-api.open-meteo.com/v1/search';
const WEATHER_BASE = 'https://api.open-meteo.com/v1/forecast';

/**
 * Geocode a city name to lat/lon + metadata
 * @param {string} cityName
 * @returns {Promise<{name, country, lat, lon, id}>}
 */
export async function geocodeCity(cityName) {
  const url = `${GEO_BASE}?name=${encodeURIComponent(cityName)}&count=1&language=en&format=json`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Geocoding failed: ${res.status}`);
  const data = await res.json();
  if (!data.results || data.results.length === 0) {
    throw new Error('CITY_NOT_FOUND');
  }
  const r = data.results[0];
  return {
    id: `${r.latitude}_${r.longitude}`,
    name: r.name,
    country: r.country_code || r.country || '',
    lat: r.latitude,
    lon: r.longitude,
  };
}

/**
 * WMO weather code → description + emoji
 */
const WMO_CODES = {
  0:  { desc: 'Clear Sky',        icon: '☀️' },
  1:  { desc: 'Mainly Clear',     icon: '🌤️' },
  2:  { desc: 'Partly Cloudy',    icon: '⛅' },
  3:  { desc: 'Overcast',         icon: '☁️' },
  45: { desc: 'Foggy',            icon: '🌫️' },
  48: { desc: 'Icy Fog',          icon: '🌫️' },
  51: { desc: 'Light Drizzle',    icon: '🌦️' },
  53: { desc: 'Drizzle',          icon: '🌧️' },
  55: { desc: 'Heavy Drizzle',    icon: '🌧️' },
  61: { desc: 'Light Rain',       icon: '🌧️' },
  63: { desc: 'Rain',             icon: '🌧️' },
  65: { desc: 'Heavy Rain',       icon: '🌧️' },
  71: { desc: 'Light Snow',       icon: '🌨️' },
  73: { desc: 'Snow',             icon: '❄️' },
  75: { desc: 'Heavy Snow',       icon: '❄️' },
  80: { desc: 'Rain Showers',     icon: '🌦️' },
  81: { desc: 'Heavy Showers',    icon: '⛈️' },
  95: { desc: 'Thunderstorm',     icon: '⛈️' },
  99: { desc: 'Hail Storm',       icon: '⛈️' },
};

function decodeWMO(code) {
  return WMO_CODES[code] || { desc: 'Unknown', icon: '🌡️' };
}

/**
 * Fetch current weather for a given lat/lon
 * @param {number} lat
 * @param {number} lon
 * @returns {Promise<WeatherData>}
 */
export async function fetchWeather(lat, lon) {
  const params = new URLSearchParams({
    latitude: lat,
    longitude: lon,
    current: [
      'temperature_2m',
      'relative_humidity_2m',
      'wind_speed_10m',
      'weather_code',
      'apparent_temperature',
      'precipitation',
    ].join(','),
    wind_speed_unit: 'kmh',
    timezone: 'auto',
  });

  const res = await fetch(`${WEATHER_BASE}?${params}`);
  if (!res.ok) throw new Error(`Weather fetch failed: ${res.status}`);
  const data = await res.json();
  const c = data.current;
  const wmo = decodeWMO(c.weather_code);

  return {
    temperature: Math.round(c.temperature_2m),
    feelsLike: Math.round(c.apparent_temperature),
    humidity: c.relative_humidity_2m,
    windSpeed: Math.round(c.wind_speed_10m),
    condition: wmo.desc,
    icon: wmo.icon,
    precipitation: c.precipitation,
    timezone: data.timezone,
    updatedAt: new Date().toISOString(),
  };
}

/**
 * Full search: geocode + weather in parallel-ish
 * @param {string} cityName
 * @returns {Promise<{city, weather}>}
 */
export async function searchCity(cityName) {
  const city = await geocodeCity(cityName);
  const weather = await fetchWeather(city.lat, city.lon);
  return { city, weather };
}
