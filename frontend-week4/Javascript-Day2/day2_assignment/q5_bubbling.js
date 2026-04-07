const grandparent = document.getElementById("grandparent");
const parent = document.getElementById("parent");
const child = document.getElementById("child");

const stopProp = document.getElementById("stop-prop");
const stopImm = document.getElementById("stop-imm");

// Helper to log
function log(phase, element, e) {
  console.log(`${phase}: ${element.id} (phase=${e.eventPhase})`);
}

/* ---------------- CAPTURING PHASE ---------------- */
grandparent.addEventListener("click", (e) => {
  log("CAPTURE", grandparent, e);
}, { capture: true });

parent.addEventListener("click", (e) => {
  log("CAPTURE", parent, e);
}, { capture: true });

child.addEventListener("click", (e) => {
  log("CAPTURE", child, e);
}, { capture: true });

/* ---------------- BUBBLING PHASE ---------------- */
grandparent.addEventListener("click", (e) => {
  log("BUBBLE", grandparent, e);
});

parent.addEventListener("click", (e) => {
  log("BUBBLE", parent, e);

  // stopPropagation
  if (stopProp.checked) {
    e.stopPropagation();
  }

  // stopImmediatePropagation
  if (stopImm.checked) {
    e.stopImmediatePropagation();
  }

});

// Add second listener on parent to show stopImmediatePropagation effect
parent.addEventListener("click", (e) => {
  console.log("SECOND LISTENER on parent");
});

child.addEventListener("click", (e) => {
  log("BUBBLE", child, e);
});