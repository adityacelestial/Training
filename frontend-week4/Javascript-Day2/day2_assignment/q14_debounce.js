// Get elements
const container = document.getElementById("container");
const loader = document.getElementById("loader");
const errorBox = document.getElementById("error");
const endMessage = document.getElementById("end");
const retryBtn = document.getElementById("retry");
const sentinel = document.getElementById("sentinel");

// Pagination values
let start = 0;
const limit = 20;
const total = 100;
let isLoading = false;

// 🔹 Simple Throttle Function
function throttle(fn, delay) {
  let lastCall = 0;

  return function () {
    const now = Date.now();

    if (now - lastCall >= delay) {
      lastCall = now;
      fn();
    }
  };
}

// 🔹 Fetch and Display Posts
async function fetchPosts() {
  // Stop if already loading or finished
  if (isLoading || start >= total) return;

  isLoading = true;
  loader.style.display = "block";
  errorBox.style.display = "none";

  try {
    const response = await fetch(
      `https://jsonplaceholder.typicode.com/posts?_start=${start}&_limit=${limit}`
    );

    if (!response.ok) throw new Error("Error fetching data");

    const data = await response.json();

    // Add posts to UI
    data.forEach(post => {
      const item = document.createElement("div");
      item.className = "post";

      item.innerHTML = `
        <h3>${post.id}. ${post.title}</h3>
        <p>${post.body}</p>
      `;

      container.appendChild(item);
    });

    // Move to next batch
    start += limit;

    // If all posts loaded
    if (start >= total) {
      observer.disconnect();
      endMessage.style.display = "block";
    }

  } catch (error) {
    errorBox.style.display = "block";
  } finally {
    loader.style.display = "none";
    isLoading = false;
  }
}

// 🔹 Use throttle
const throttledFetch = throttle(fetchPosts, 500);

// 🔹 Observer for infinite scroll
const observer = new IntersectionObserver((entries) => {
  if (entries[0].isIntersecting) {
    throttledFetch();
  }
});

// Start observing sentinel
observer.observe(sentinel);

// Retry button
retryBtn.addEventListener("click", fetchPosts);

// Initial load
fetchPosts();