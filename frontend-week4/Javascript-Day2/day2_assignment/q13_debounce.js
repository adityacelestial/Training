// ─────────────────────────────────────────────
// DEBOUNCE HELPER
// Waits until the user stops typing before running the function.
// "delay" is in milliseconds (we use 300ms = 0.3 seconds).
// ─────────────────────────────────────────────
function debounce(fn, delay) {
  let timer; // holds the countdown

  return function (...args) {
    clearTimeout(timer);            // cancel the previous countdown
    timer = setTimeout(() => {      // start a fresh countdown
      fn(...args);
    }, delay);
  };
}


// ─────────────────────────────────────────────
// LIVE SEARCH
// ─────────────────────────────────────────────
class LiveSearch {
  constructor() {
    // Grab the elements we need from the page
    this.searchBox    = document.getElementById('search-input');
    this.resultsList  = document.getElementById('results-list');
    this.dropdown     = document.getElementById('results-dropdown');
    this.statusMsg    = document.getElementById('status-msg');

    // This lets us cancel a fetch request that's still in-flight
    this.currentRequest = null;

    this.attachEvents();
  }

  // Wire up the search box so it calls search() as the user types
  attachEvents() {
    const searchWithDelay = debounce((event) => {
      this.search(event.target.value);
    }, 300);

    this.searchBox.addEventListener('input', searchWithDelay);
  }

  // ── Main search function ──────────────────
  async search(rawQuery) {
    const query = rawQuery.trim();

    // Don't search for very short input — reset and bail out
    if (query.length < 2) {
      this.hideDropdown();
      return;
    }

    // If a previous fetch is still running, cancel it
    if (this.currentRequest) {
      this.currentRequest.abort();
    }
    this.currentRequest = new AbortController();

    this.showLoadingState();

    try {
      // Fetch all users (JSONPlaceholder doesn't support filtering,
      // so we fetch everything and filter ourselves)
      const response = await fetch('https://jsonplaceholder.typicode.com/users', {
        signal: this.currentRequest.signal   // attach cancel signal
      });

      const allUsers = await response.json();

      // Keep only users whose name contains the search query
      const matchingUsers = allUsers.filter(user =>
        user.name.toLowerCase().includes(query.toLowerCase())
      );

      this.showResults(matchingUsers, query);

    } catch (error) {
      // AbortError is expected when we cancel — don't show it as an error
      if (error.name === 'AbortError') return;

      this.statusMsg.textContent = 'Something went wrong. Please try again.';
    }
  }

  // ── Render a list of matching users ──────
  showResults(users, query) {
    this.statusMsg.textContent = '';
    this.resultsList.innerHTML = '';

    if (users.length === 0) {
      this.statusMsg.textContent = 'No results found.';
      return;
    }

    users.forEach(user => {
      const item = document.createElement('li');

      // Wrap the matched part of the name in <mark> to highlight it
      const highlight = new RegExp(`(${query})`, 'gi');
      item.innerHTML = user.name.replace(highlight, '<mark>$1</mark>');

      this.resultsList.appendChild(item);
    });

    this.dropdown.classList.remove('hidden');
  }

  // ── UI state helpers ─────────────────────
  showLoadingState() {
    this.dropdown.classList.remove('hidden');
    this.resultsList.innerHTML = '';
    this.statusMsg.textContent = '🌀 Searching...';
  }

  hideDropdown() {
    this.dropdown.classList.add('hidden');
    this.resultsList.innerHTML = '';
    this.statusMsg.textContent = '';
  }
}


// Start the app
new LiveSearch();