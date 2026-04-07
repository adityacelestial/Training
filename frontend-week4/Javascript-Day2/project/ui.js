// ui.js — All DOM manipulation & rendering (no innerHTML for user data)
import { el, formatTemp, relativeTime, animateClass } from './utils.js';
import { isFavorite } from './storage.js';

// ── Toast notifications ────────────────────────────────────────────────────────

let toastContainer;

export function initToasts() {
  toastContainer = document.getElementById('toast-container');
}

/**
 * @param {string} message
 * @param {'info'|'error'|'success'|'warning'} type
 */
export function showToast(message, type = 'info') {
  const icons = { info: 'ℹ️', error: '✖', success: '✔', warning: '⚠️' };
  const toast = el('div', { className: `toast toast--${type}`, role: 'alert', 'aria-live': 'assertive' },
    el('span', { className: 'toast__icon', textContent: icons[type] }),
    el('span', { className: 'toast__msg', textContent: message }),
    el('button', {
      className: 'toast__close',
      'aria-label': 'Dismiss notification',
      textContent: '×',
      onClick: () => dismissToast(toast),
    })
  );

  toastContainer.appendChild(toast);
  requestAnimationFrame(() => toast.classList.add('toast--show'));

  setTimeout(() => dismissToast(toast), 4000);
}

function dismissToast(toast) {
  toast.classList.remove('toast--show');
  toast.addEventListener('transitionend', () => toast.remove(), { once: true });
}

// ── Spinner ────────────────────────────────────────────────────────────────────

export function showSpinner() {
  document.getElementById('spinner').removeAttribute('hidden');
}

export function hideSpinner() {
  document.getElementById('spinner').setAttribute('hidden', '');
}

// ── Weather Cards ──────────────────────────────────────────────────────────────

/**
 * Build a weather card element (no innerHTML for user data)
 * @param {{ city, weather }} result
 * @param {Function} onFavoriteToggle
 * @param {Function} onRefresh
 * @returns {HTMLElement}
 */
export function buildWeatherCard(result, onFavoriteToggle, onRefresh) {
  const { city, weather } = result;
  const fav = isFavorite(city.id);

  const card = el('article', {
    className: 'weather-card',
    'data-city-id': city.id,
    'aria-label': `Weather card for ${city.name}`,
    tabindex: '0',
  });

  // Header row
  const header = el('div', { className: 'card__header' });

  const titleBlock = el('div', { className: 'card__title-block' });
  const cityName = el('h2', { className: 'card__city' });
  cityName.textContent = city.name;
  const countryBadge = el('span', { className: 'card__country' });
  countryBadge.textContent = city.country.toUpperCase();
  titleBlock.append(cityName, countryBadge);

  const actions = el('div', { className: 'card__actions' });

  const favBtn = el('button', {
    className: `btn-icon btn-fav${fav ? ' btn-fav--active' : ''}`,
    'aria-label': fav ? `Remove ${city.name} from favorites` : `Add ${city.name} to favorites`,
    'aria-pressed': String(fav),
    onClick: (e) => { e.stopPropagation(); onFavoriteToggle(city, card); },
  });
  favBtn.textContent = '★';

  const refreshBtn = el('button', {
    className: 'btn-icon btn-refresh',
    'aria-label': `Refresh weather for ${city.name}`,
    title: 'Refresh',
    onClick: (e) => { e.stopPropagation(); onRefresh(city); },
  });
  refreshBtn.textContent = '↻';

  actions.append(favBtn, refreshBtn);
  header.append(titleBlock, actions);

  // Main weather display
  const body = el('div', { className: 'card__body' });

  const iconEl = el('div', { className: 'card__icon', 'aria-hidden': 'true' });
  iconEl.textContent = weather.icon;

  const tempBlock = el('div', { className: 'card__temp-block' });
  const tempEl = el('div', { className: 'card__temp' });
  tempEl.textContent = formatTemp(weather.temperature);
  const feelsEl = el('div', { className: 'card__feels' });
  feelsEl.textContent = `Feels like ${formatTemp(weather.feelsLike)}`;
  tempBlock.append(tempEl, feelsEl);

  body.append(iconEl, tempBlock);

  // Condition label
  const condEl = el('div', { className: 'card__condition' });
  condEl.textContent = weather.condition;

  // Stats grid
  const stats = el('div', { className: 'card__stats' });

  const statItems = [
    { label: 'Humidity', value: `${weather.humidity}%`, icon: '💧' },
    { label: 'Wind', value: `${weather.windSpeed} km/h`, icon: '💨' },
    { label: 'Rain', value: `${weather.precipitation} mm`, icon: '🌧️' },
  ];

  for (const s of statItems) {
    const stat = el('div', { className: 'card__stat' });
    const statIcon = el('span', { className: 'stat__icon', 'aria-hidden': 'true' });
    statIcon.textContent = s.icon;
    const statLabel = el('span', { className: 'stat__label' });
    statLabel.textContent = s.label;
    const statVal = el('span', { className: 'stat__value' });
    statVal.textContent = s.value;
    stat.append(statIcon, statLabel, statVal);
    stats.appendChild(stat);
  }

  // Footer
  const footer = el('div', { className: 'card__footer' });
  const updatedEl = el('span', { className: 'card__updated' });
  updatedEl.textContent = `Updated ${relativeTime(weather.updatedAt)}`;
  footer.appendChild(updatedEl);

  card.append(header, body, condEl, stats, footer);

  // Keyboard: Enter/Space triggers refresh
  card.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onRefresh(city);
    }
  });

  // Entry animation via rAF
  card.style.opacity = '0';
  card.style.transform = 'translateY(20px)';
  requestAnimationFrame(() => {
    card.style.transition = 'opacity 0.35s ease, transform 0.35s ease';
    requestAnimationFrame(() => {
      card.style.opacity = '1';
      card.style.transform = 'translateY(0)';
    });
  });

  return card;
}

/**
 * Update the favorite button state inside a card
 */
export function updateFavButton(card, isFav, cityName) {
  const btn = card.querySelector('.btn-fav');
  if (!btn) return;
  btn.classList.toggle('btn-fav--active', isFav);
  btn.setAttribute('aria-pressed', String(isFav));
  btn.setAttribute('aria-label', isFav ? `Remove ${cityName} from favorites` : `Add ${cityName} to favorites`);
  animateClass(btn, 'btn--pulse');
}

// ── Render cards grid ──────────────────────────────────────────────────────────

/**
 * Renders multiple weather cards using DocumentFragment for performance
 * @param {Array} results
 * @param {HTMLElement} container
 * @param {Function} onFavoriteToggle
 * @param {Function} onRefresh
 */
export function renderCards(results, container, onFavoriteToggle, onRefresh) {
  container.innerHTML = '';
  const frag = document.createDocumentFragment();
  for (const result of results) {
    frag.appendChild(buildWeatherCard(result, onFavoriteToggle, onRefresh));
  }
  container.appendChild(frag);
}

// ── Favorites Sidebar ──────────────────────────────────────────────────────────

/**
 * Render the favorites list (event delegation on parent)
 * @param {City[]} favorites
 * @param {HTMLElement} listEl
 */
export function renderFavoritesList(favorites, listEl) {
  listEl.innerHTML = '';
  const frag = document.createDocumentFragment();

  if (favorites.length === 0) {
    const empty = el('li', { className: 'fav-empty', textContent: 'No favorites yet.' });
    frag.appendChild(empty);
  } else {
    for (const city of favorites) {
      const item = el('li', {
        className: 'fav-item',
        'data-city-id': city.id,
        'data-city-name': city.name,
        'data-city-lat': city.lat,
        'data-city-lon': city.lon,
        'data-city-country': city.country,
        tabindex: '0',
        'aria-label': `Load weather for ${city.name}`,
        role: 'button',
      });

      const nameEl = el('span', { className: 'fav-item__name' });
      nameEl.textContent = city.name;
      const countryEl = el('span', { className: 'fav-item__country' });
      countryEl.textContent = city.country.toUpperCase();

      const delBtn = el('button', {
        className: 'btn-icon btn-del',
        'aria-label': `Remove ${city.name} from favorites`,
        'data-action': 'delete',
        'data-city-id': city.id,
        textContent: '✕',
      });

      item.append(nameEl, countryEl, delBtn);
      frag.appendChild(item);
    }
  }

  listEl.appendChild(frag);
}

// ── Error state ────────────────────────────────────────────────────────────────

export function showError(container, message, onRetry) {
  container.innerHTML = '';
  const wrap = el('div', { className: 'error-state', role: 'alert' });
  const icon = el('div', { className: 'error-state__icon', 'aria-hidden': 'true', textContent: '⚠️' });
  const msg = el('p', { className: 'error-state__msg' });
  msg.textContent = message;
  const retry = el('button', { className: 'btn-retry', textContent: 'Try Again', onClick: onRetry });
  wrap.append(icon, msg, retry);
  container.appendChild(wrap);
}

// ── Empty state ────────────────────────────────────────────────────────────────

export function showEmptyState(container) {
  container.innerHTML = '';
  const wrap = el('div', { className: 'empty-state' });
  const icon = el('div', { className: 'empty-state__icon', textContent: '🌤️', 'aria-hidden': 'true' });
  const msg = el('p', { className: 'empty-state__msg', textContent: 'Search for a city to see its weather.' });
  const hint = el('p', { className: 'empty-state__hint', textContent: 'Or load a favorite from the sidebar.' });
  wrap.append(icon, msg, hint);
  container.appendChild(wrap);
}
