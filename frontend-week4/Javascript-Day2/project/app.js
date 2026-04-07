// app.js — Main entry point, wires all modules together
import { searchCity, fetchWeather } from './api.js';
import {
  getFavorites, addFavorite, removeFavorite, isFavorite,
  getTheme, saveTheme, getLastCityCookie, setLastCityCookie,
} from './storage.js';
import {
  initToasts, showToast, showSpinner, hideSpinner,
  renderCards, renderFavoritesList, buildWeatherCard,
  updateFavButton, showError, showEmptyState,
} from './ui.js';
import { debounce, validateCityName } from './utils.js';
import { subscribe, setState, getState } from './state.js';


const searchInput   = document.getElementById('search-input');
const searchBtn     = document.getElementById('search-btn');
const cardsGrid     = document.getElementById('cards-grid');
const favList       = document.getElementById('fav-list');
const themeToggle   = document.getElementById('theme-toggle');
const sidebar       = document.getElementById('sidebar');
const sidebarToggle = document.getElementById('sidebar-toggle');
const closeSidebar  = document.getElementById('close-sidebar');


function init() {
  initToasts();

  // Load persisted state
  const theme = getTheme();
  const favorites = getFavorites();
  setState({ theme, favorites });

  applyTheme(theme);

 
  const lastCity = getLastCityCookie();
  if (lastCity) searchInput.value = lastCity;

  subscribe(onStateChange);

  bindEvents();
  showEmptyState(cardsGrid);
}

function onStateChange(state, _prev, changedKeys) {
  if (changedKeys.includes('favorites')) {
    renderFavoritesList(state.favorites, favList);
  }
  if (changedKeys.includes('theme')) {
    applyTheme(state.theme);
  }
}


function bindEvents() {
  // Debounced input (300ms)
  const debouncedSearch = debounce(() => {
    const val = searchInput.value;
    const { valid } = validateCityName(val);
    if (valid) doSearch(val);
  }, 300);

  searchInput.addEventListener('input', debouncedSearch);

  // Enter key
  searchInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleSearchSubmit();
    }
  });

  // Button click
  searchBtn.addEventListener('click', handleSearchSubmit);

   
  themeToggle.addEventListener('click', () => {
    const next = getState().theme === 'dark' ? 'light' : 'dark';
    saveTheme(next);
    setState({ theme: next });
  });

  // Sidebar toggle (mobile)
  sidebarToggle.addEventListener('click', () => sidebar.classList.toggle('sidebar--open'));
  closeSidebar.addEventListener('click', () => sidebar.classList.remove('sidebar--open'));

  // Event delegation on favorites list (single listener)
  favList.addEventListener('click', onFavListClick);
  favList.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') onFavListClick(e);
  });
}

function handleSearchSubmit() {
  const val = searchInput.value.trim();
  const { valid, message } = validateCityName(val);
  if (!valid) {
    showToast(message, 'warning');
    searchInput.focus();
    searchInput.classList.add('input--error');
    setTimeout(() => searchInput.classList.remove('input--error'), 1000);
    return;
  }
  doSearch(val);
}

async function doSearch(query) {
  setState({ loading: true, lastQuery: query });
  showSpinner();
  cardsGrid.innerHTML = '';

  try {
    const result = await searchCity(query);
    setLastCityCookie(query);
    addResultCard(result);
    showToast(`Loaded weather for ${result.city.name}`, 'success');
  } catch (err) {
    handleSearchError(err, query);
  } finally {
    hideSpinner();
    setState({ loading: false });
  }
}

function handleSearchError(err, query) {
  if (err.message === 'CITY_NOT_FOUND') {
    showError(cardsGrid, `City "${query}" not found. Check the spelling and try again.`,
      () => doSearch(query));
    showToast('City not found', 'error');
  } else if (err.name === 'TypeError' || err.message.includes('fetch')) {
    showError(cardsGrid, 'Network error. Please check your connection.', () => doSearch(query));
    showToast('Network error — check your connection', 'error');
  } else {
    showError(cardsGrid, `Something went wrong: ${err.message}`, () => doSearch(query));
    showToast('Unexpected error', 'error');
  }
}


function addResultCard(result) {
  const existing = cardsGrid.querySelector(`[data-city-id="${result.city.id}"]`);
  if (existing) existing.remove();

  const card = buildWeatherCard(result, onFavoriteToggle, onRefresh);
  cardsGrid.prepend(card);

  const emptyState = cardsGrid.querySelector('.empty-state, .error-state');
  if (emptyState) emptyState.remove();
}

async function onRefresh(city) {
  const card = cardsGrid.querySelector(`[data-city-id="${city.id}"]`);
  if (card) card.classList.add('card--refreshing');
  showSpinner();
  try {
    const weather = await fetchWeather(city.lat, city.lon);
    const result = { city, weather };
    const newCard = buildWeatherCard(result, onFavoriteToggle, onRefresh);
    card?.replaceWith(newCard);
    showToast(`Refreshed ${city.name}`, 'info');
  } catch {
    showToast(`Failed to refresh ${city.name}`, 'error');
    card?.classList.remove('card--refreshing');
  } finally {
    hideSpinner();
  }
}

function onFavoriteToggle(city, card) {
  const fav = isFavorite(city.id);
  if (fav) {
    removeFavorite(city.id);
    setState({ favorites: getFavorites() });
    updateFavButton(card, false, city.name);
    showToast(`Removed ${city.name} from favorites`, 'info');
  } else {
    addFavorite(city);
    setState({ favorites: getFavorites() });
    updateFavButton(card, true, city.name);
    showToast(`Added ${city.name} to favorites ★`, 'success');
  }
}


function onFavListClick(e) {
  const deleteBtn = e.target.closest('[data-action="delete"]');
  const item = e.target.closest('.fav-item');

  if (deleteBtn) {
    e.stopPropagation();
    const cityId = deleteBtn.dataset.cityId;
    const cityName = item?.dataset.cityName || 'this city';

    // confirm() before removing a favorite
    const confirmed = confirm(`Remove ${cityName} from favorites?`);
    if (!confirmed) return;

    removeFavorite(cityId);
    setState({ favorites: getFavorites() });
    showToast(`Removed ${cityName}`, 'info');
    return;
  }

  if (item && (e.type === 'click' || e.key === 'Enter' || e.key === ' ')) {
    e.preventDefault();
    const city = {
      id: item.dataset.cityId,
      name: item.dataset.cityName,
      lat: parseFloat(item.dataset.cityLat),
      lon: parseFloat(item.dataset.cityLon),
      country: item.dataset.cityCountry,
    };
    sidebar.classList.remove('sidebar--open');
    doSearchByCity(city);
  }
}

async function doSearchByCity(city) {
  showSpinner();
  cardsGrid.innerHTML = '';
  try {
    const weather = await fetchWeather(city.lat, city.lon);
    addResultCard({ city, weather });
    setLastCityCookie(city.name);
  } catch {
    showError(cardsGrid, `Failed to load weather for ${city.name}`, () => doSearchByCity(city));
    showToast(`Failed to load ${city.name}`, 'error');
  } finally {
    hideSpinner();
  }
}


function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  themeToggle.textContent = theme === 'dark' ? '☀️' : '🌙';
  themeToggle.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
}

document.addEventListener('DOMContentLoaded', init);