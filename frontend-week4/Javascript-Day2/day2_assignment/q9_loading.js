const usersEl = document.getElementById("users");
const postsEl = document.getElementById("posts");
const todosEl = document.getElementById("todos");
const refreshBtn = document.getElementById("refreshBtn");
const loadTimeEl = document.getElementById("loadTime");

// Helper: show loading
function showLoading(el) {
  el.innerHTML = `<div class="spinner">Loading...</div>`;
}

// Helper: show error with retry
function showError(el, retryFn) {
  el.innerHTML = `
    <div class="error">Failed to load</div>
    <button>Retry</button>
  `;
  el.querySelector("button").onclick = retryFn;
}

// Fetch functions
async function fetchUsers() {
  showLoading(usersEl);
  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/users");
    if (!res.ok) throw new Error();
    const data = await res.json();

    usersEl.innerHTML = data
      .map(user => `<div class="user">${user.name}</div>`)
      .join("");
  } catch {
    showError(usersEl, fetchUsers);
  }
}

async function fetchPosts() {
  showLoading(postsEl);
  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/posts?userId=1");
    if (!res.ok) throw new Error();
    const data = await res.json();

    postsEl.innerHTML = data
      .slice(0, 5)
      .map(post => `<div>${post.title}</div>`)
      .join("");
  } catch {
    showError(postsEl, fetchPosts);
  }
}

async function fetchTodos() {
  showLoading(todosEl);
  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/todos?userId=1");
    if (!res.ok) throw new Error();
    const data = await res.json();

    todosEl.innerHTML = data
      .slice(0, 5)
      .map(todo => `
        <div class="todo">
          <input type="checkbox" ${todo.completed ? "checked" : ""} disabled />
          <span>${todo.title}</span>
        </div>
      `)
      .join("");
  } catch {
    showError(todosEl, fetchTodos);
  }
}

// Load all (with timing + Promise.allSettled)
async function loadAll() {
  const start = performance.now();

  // Start all fetches immediately
  const promises = [
    fetchUsers(),
    fetchPosts(),
    fetchTodos()
  ];

  // Wait for all to settle (important for timing only)
  await Promise.allSettled(promises);

  const end = performance.now();
  loadTimeEl.textContent = `Loaded in ${Math.round(end - start)} ms`;
}

// Refresh button
refreshBtn.addEventListener("click", loadAll);

// Initial load
loadAll();