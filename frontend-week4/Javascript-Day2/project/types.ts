// types.ts — TypeScript interfaces (Bonus)

export interface City {
  id: string;          // "lat_lon" composite key
  name: string;
  country: string;
  lat: number;
  lon: number;
}

export interface WeatherData {
  temperature: number;     // °C
  feelsLike: number;       // °C
  humidity: number;        // %
  windSpeed: number;       // km/h
  condition: string;       // human-readable
  icon: string;            // emoji
  precipitation: number;   // mm
  timezone: string;
  updatedAt: string;       // ISO string
}

export interface SearchResult {
  city: City;
  weather: WeatherData;
}

export type Theme = 'light' | 'dark';

export interface AppState {
  results: SearchResult[];
  favorites: City[];
  theme: Theme;
  loading: boolean;
  lastQuery: string;
}

export type StateListener = (
  newState: AppState,
  prevState: AppState,
  changedKeys: (keyof AppState)[]
) => void;

export interface ValidationResult {
  valid: boolean;
  message: string;
}
