class SimpleToast {
  constructor() {
    this.wrapper = document.getElementById("toastWrapper");
    this.maxVisible = 3;
    this.queue = [];
    this.active = 0;
  }

  show(message, type = "info", duration = 3000) {
    if (this.active >= this.maxVisible) {
      this.queue.push({ message, type, duration });
      return;
    }

    this.createToast(message, type, duration);
  }

  createToast(message, type, duration) {
    this.active++;

    const toast = document.createElement("div");
    toast.className = `toast ${type}`;

    toast.innerHTML = `
      <div class="toast-row">
        <span>${this.getIcon(type)}</span>
        <span>${message}</span>
        <button class="close-btn">×</button>
      </div>
    `;

    const closeBtn = toast.querySelector(".close-btn");

    // Close manually
    closeBtn.addEventListener("click", () => {
      this.removeToast(toast);
    });

    this.wrapper.prepend(toast);

    // Auto remove
    if (duration > 0) {
      setTimeout(() => {
        this.removeToast(toast);
      }, duration);
    }
  }

  removeToast(toast) {
    toast.classList.add("hide");

    toast.addEventListener(
      "animationend",
      () => {
        toast.remove();
        this.active--;

        // Show next toast from queue
        if (this.queue.length > 0) {
          const next = this.queue.shift();
          this.createToast(next.message, next.type, next.duration);
        }
      },
      { once: true }
    );
  }

  getIcon(type) {
    switch (type) {
      case "success": return "✔";
      case "error": return "✖";
      case "warning": return "⚠";
      default: return "ℹ";
    }
  }
}

// Usage
const toast = new SimpleToast();

document.querySelectorAll(".controls button").forEach((btn) => {
  btn.addEventListener("click", () => {
    const type = btn.dataset.type;

    if (type === "success") toast.show("Saved!", "success");
    if (type === "error") toast.show("Error occurred", "error");
    if (type === "warning") toast.show("Warning!", "warning");
    if (type === "info") toast.show("Info message", "info");
    if (type === "persistent") toast.show("Manual close only", "warning", 0);
  });
});