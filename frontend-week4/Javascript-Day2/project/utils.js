// utils.js — Pure utility functions

/**
 * Debounce: delays fn execution until after `delay` ms of silence
 * @param {Function} fn
 * @param {number} delay
 * @returns {Function}
 */
export function debounce(fn, delay) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), delay);
  };
}

/**
 * Validate a city name: non-empty, letters/spaces/hyphens only
 * Uses Constraint Validation API via a hidden input
 * @param {string} value
 * @returns {{ valid: boolean, message: string }}
 */
export function validateCityName(value) {
  const trimmed = value.trim();

  if (!trimmed) {
    return { valid: false, message: 'Please enter a city name.' };
  }

  // Constraint Validation API
  const input = document.createElement('input');
  input.type = 'text';
  input.required = true;
  input.pattern = "[A-Za-zÀ-ÖØ-öø-ÿ\\s\\-']+";
  input.value = trimmed;

  if (!input.checkValidity()) {
    return { valid: false, message: 'City name may only contain letters, spaces, or hyphens.' };
  }

  if (trimmed.length < 2) {
    return { valid: false, message: 'City name must be at least 2 characters.' };
  }

  if (trimmed.length > 60) {
    return { valid: false, message: 'City name is too long.' };
  }

  return { valid: true, message: '' };
}

/**
 * Format temperature with unit
 * @param {number} temp  @param {'C'|'F'} unit
 * @returns {string}
 */
export function formatTemp(temp, unit = 'C') {
  return `${temp}°${unit}`;
}

/**
 * requestAnimationFrame-based animation helper
 * @param {HTMLElement} el
 * @param {string} className
 * @param {number} duration  ms
 */
export function animateClass(el, className, duration = 400) {
  requestAnimationFrame(() => {
    el.classList.add(className);
    setTimeout(() => el.classList.remove(className), duration);
  });
}

/**
 * Create a DOM element with attributes and optional children
 * @param {string} tag
 * @param {Object} attrs
 * @param {...(Node|string)} children
 * @returns {HTMLElement}
 */
export function el(tag, attrs = {}, ...children) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === 'className') node.className = v;
    else if (k === 'textContent') node.textContent = v;
    else if (k.startsWith('on')) node.addEventListener(k.slice(2).toLowerCase(), v);
    else node.setAttribute(k, v);
  }
  for (const child of children) {
    if (child instanceof Node) node.appendChild(child);
    else if (child != null) node.appendChild(document.createTextNode(String(child)));
  }
  return node;
}

/**
 * Relative time label
 * @param {string} isoString
 * @returns {string}
 */
export function relativeTime(isoString) {
  const diff = Math.round((Date.now() - new Date(isoString).getTime()) / 1000);
  if (diff < 60) return 'Just now';
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  return `${Math.floor(diff / 3600)}h ago`;
}
