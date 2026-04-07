// ===============================
// Cookie Manager
// ===============================
const CookieManager = {

  set(name, value, options = {}) {
    let cookie = encodeURIComponent(name) + "=" + encodeURIComponent(value);

    // Expiry (days)
    if (options.expires) {
      const date = new Date();
      date.setTime(date.getTime() + options.expires * 86400000);
      cookie += "; expires=" + date.toUTCString();
    }

    // Path
    cookie += "; path=" + (options.path || "/");

    // Secure
    if (options.secure) cookie += "; secure";

    // SameSite
    if (options.sameSite) cookie += "; samesite=" + options.sameSite;

    document.cookie = cookie;
  },

  get(name) {
    const cookies = document.cookie.split(";");

    for (let c of cookies) {
      const [key, ...val] = c.split("=");

      const k = decodeURIComponent(key.trim());
      const v = decodeURIComponent(val.join("=").trim());

      if (k === name) return v;
    }

    return null;
  },

  getAll() {
    const result = {};
    const cookies = document.cookie.split(";");

    cookies.forEach(c => {
      const [key, ...val] = c.split("=");

      if (!key) return;

      const k = decodeURIComponent(key.trim());
      const v = decodeURIComponent(val.join("=").trim());

      result[k] = v;
    });

    return result;
  },

  delete(name) {
    this.set(name, "", { expires: -1, path: "/" });
  },

  has(name) {
    return this.get(name) !== null;
  }
};



// ===============================
// Session Tracker
// ===============================
function trackSession() {
  let visits = CookieManager.get("visits");
  let firstVisit = CookieManager.get("firstVisit");
  let lastVisit = CookieManager.get("lastVisit");

  const now = new Date().toLocaleString();

  if (!visits) {
    visits = 1;
    firstVisit = now;
  } else {
    visits = parseInt(visits) + 1;
  }

  // Save cookies (30 days)
  CookieManager.set("visits", visits, { expires: 30 });
  CookieManager.set("firstVisit", firstVisit, { expires: 30 });
  CookieManager.set("lastVisit", now, { expires: 30 });

  // Default theme
  if (!CookieManager.has("theme")) {
    CookieManager.set("theme", "light", { expires: 30 });
  }

  // Display
  document.getElementById("sessionInfo").innerText =
    `Visit #${visits} | First: ${firstVisit} | Last: ${lastVisit || "First visit"}`;
}

// Run on load
trackSession();



// ===============================
// Button Functions
// ===============================
function setTheme() {
  CookieManager.set("theme", "dark", { expires: 30 });
  document.getElementById("output").innerText = "Theme set to dark";
}

function getTheme() {
  const theme = CookieManager.get("theme");
  document.getElementById("output").innerText =
    "Theme: " + (theme || "not set");
}

function deleteTheme() {
  CookieManager.delete("theme");
  document.getElementById("output").innerText = "Theme deleted";
}

function showAll() {
  const all = CookieManager.getAll();
  document.getElementById("output").innerText =
    JSON.stringify(all, null, 2);
}