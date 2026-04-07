# ◈ Atmos — Weather Dashboard

A browser-based weather dashboard demonstrating Day-2 JavaScript concepts.  
**No API key required** — uses the free [Open-Meteo](https://open-meteo.com/) API.

---

## 🚀 Running the project

Because it uses ES Modules (`type="module"`), you **must** serve it over HTTP:

```bash
# Option 1: Python
python3 -m http.server 5500

# Option 2: Node / npx
npx serve .

# Option 3: VS Code Live Server
# Right-click index.html → Open with Live Server
```

Then open `http://localhost:5500` in your browser.

---

## 📁 File structure

```
weather-dashboard/
├── index.html          — App shell (no innerHTML for user data)
├── style.css           — Full theme system (dark/light, responsive)
└── src/
    ├── app.js          — Entry point, wires all modules
    ├── api.js          — Open-Meteo geocoding + weather fetching
    ├── storage.js      — localStorage + cookie helpers
    ├── ui.js           — All DOM building (DocumentFragment, rAF)
    ├── state.js        — Observer pattern (subscribe/setState)
    ├── utils.js        — debounce, validateCityName, el(), etc.
    └── types.ts        — TypeScript interfaces (bonus)
```

---

## ✅ Day-2 Concept Checklist

| Concept | Implementation |
|---|---|
| **DOM Selection & Manipulation** | All cards/lists built with `el()` helper (no innerHTML for user data) |
| **Event Handling & Delegation** | Single `click` listener on `#fav-list`; keyboard `Enter` triggers search |
| **Event Bubbling** | Nested `[data-action="delete"]` bubbles up to list handler |
| **Form Validation** | `validateCityName()` uses Constraint Validation API (`input.checkValidity()`) |
| **alert / confirm** | `confirm()` before removing a favorite |
| **Fetch API** | `async/await` in `api.js`; network error → toast + retry button |
| **Loading & Error States** | Spinner overlay + `showError()` with retry; success toast |
| **localStorage** | Favorites array (JSON) + theme preference persisted |
| **Cookies** | Last searched city stored in cookie (7-day expiry), pre-filled on load |
| **JSON parse/stringify** | `getFavorites()` / `saveFavorites()` serialize/deserialize |
| **Debounce** | 300ms debounce on search `input` event |
| **ES6 Modules** | `api.js`, `storage.js`, `ui.js`, `utils.js`, `state.js`, `app.js` |
| **Observer Pattern** | `subscribe()` / `setState()` in `state.js`; UI re-renders on state change |
| **Accessibility** | ARIA labels, roles, `aria-live`, keyboard navigation, skip link |
| **Performance** | `DocumentFragment` for list rendering, `requestAnimationFrame` for animations |
| **TypeScript (Bonus)** | `types.ts` with `City`, `WeatherData`, `AppState`, `ValidationResult` interfaces |

---

## 🌐 API used

**Open-Meteo** — completely free, no API key required.

- Geocoding: `https://geocoding-api.open-meteo.com/v1/search`
- Weather: `https://api.open-meteo.com/v1/forecast`

Data includes temperature, feels-like, humidity, wind speed, precipitation, and WMO weather codes (mapped to descriptions + emoji).

---

## 🎨 Design

- **Aesthetic**: Refined dark-first, editorial / architectural
- **Fonts**: Syne (display) + DM Sans (body)  
- **Themes**: Dark (default) + Light, toggled and persisted
- **Responsive**: Mobile sidebar drawer + desktop sticky sidebar
