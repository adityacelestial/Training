// storage.js — localStorage + cookie helpers

const FAVORITES_KEY = 'wdash_favorites';
const THEME_KEY = 'wdash_theme';
const LAST_CITY_COOKIE = 'wdash_last_city';

// ── Favorites ─────────────────────────────────────────────────────────────────

export function getFavorites() {
  try {
    const raw = localStorage.getItem(FAVORITES_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}


export function saveFavorites(favorites) {
  localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
}

export function addFavorite(city) {
  const favs = getFavorites();
  if (!favs.find(f => f.id === city.id)) {
    favs.push(city);
    saveFavorites(favs);
  }
}

export function removeFavorite(cityId) {
  const favs = getFavorites().filter(f => f.id !== cityId);
  saveFavorites(favs);
}

export function isFavorite(cityId) {
  return getFavorites().some(f => f.id === cityId);
}

// ── Theme ──────────────────────────────────────────────────────────────────────

export function getTheme() {
  return localStorage.getItem(THEME_KEY) || 'dark';
}

export function saveTheme(theme) {
  localStorage.setItem(THEME_KEY, theme);
}

// ── Last searched city (cookie, 7-day expiry) ─────────────────────────────────


export function setLastCityCookie(cityName) {
  const expires = new Date();
  expires.setDate(expires.getDate() + 7);
  document.cookie = `${LAST_CITY_COOKIE}=${encodeURIComponent(cityName)}; expires=${expires.toUTCString()}; path=/; SameSite=Lax`;
}

export function getLastCityCookie() {
  const match = document.cookie
    .split('; ')
    .find(row => row.startsWith(`${LAST_CITY_COOKIE}=`));
  return match ? decodeURIComponent(match.split('=')[1]) : null;
}
