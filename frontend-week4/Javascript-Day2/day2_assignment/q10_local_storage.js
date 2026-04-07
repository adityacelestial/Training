const titleInput = document.getElementById("title");
const contentInput = document.getElementById("content");
const colorInput = document.getElementById("color");
const addBtn = document.getElementById("addBtn");

const searchInput = document.getElementById("search");
const sortSelect = document.getElementById("sort");

const notesContainer = document.getElementById("notesContainer");
const info = document.getElementById("info");

const exportBtn = document.getElementById("exportBtn");
const importFile = document.getElementById("importFile");

let notes = loadNotes();

function saveNotes() {
    try {
        localStorage.setItem("notes", JSON.stringify(notes));
    } catch (e) {
        if (e.name === "QuotaExceededError") {
            alert("LocalStorage full!");
        }
    }
}

function loadNotes() {
    return JSON.parse(localStorage.getItem("notes")) || [];
}

// ---------- CREATE NOTE ----------
addBtn.addEventListener("click", () => {
    const title = titleInput.value.trim();
    const content = contentInput.value.trim();

    if (!title || !content) return;

    const note = {
        id: Date.now() + Math.random(),
        title,
        content,
        color: colorInput.value,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    };

    notes.push(note);
    saveNotes();
    renderNotes();

    titleInput.value = "";
    contentInput.value = "";
});

// ---------- DELETE NOTE ----------
function deleteNote(id) {
    if (!confirm("Delete this note?")) return;

    notes = notes.filter(n => n.id !== id);
    saveNotes();
    renderNotes();
}

// ---------- EDIT NOTE ----------
function editNote(id) {
    const note = notes.find(n => n.id === id);
    if (!note) return;

    const newTitle = prompt("Edit title:", note.title);
    const newContent = prompt("Edit content:", note.content);

    if (newTitle !== null) note.title = newTitle;
    if (newContent !== null) note.content = newContent;

    note.updatedAt = new Date().toISOString();

    saveNotes();
    renderNotes();
}

// ---------- RENDER ----------
function renderNotes() {
    const searchText = searchInput.value.toLowerCase();
    const sortType = sortSelect.value;

    let filtered = notes.filter(n =>
        n.title.toLowerCase().includes(searchText) ||
        n.content.toLowerCase().includes(searchText)
    );

    if (sortType === "date") {
        filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    } else {
        filtered.sort((a, b) => a.title.localeCompare(b.title));
    }

    notesContainer.innerHTML = "";

    filtered.forEach(note => {
        const div = document.createElement("div");
        div.className = "note";
        div.style.background = note.color;

        div.innerHTML = `
            <h4>${note.title}</h4>
            <p>${note.content}</p>
            <small>Updated: ${new Date(note.updatedAt).toLocaleString()}</small>
            <br/>
            <button onclick="editNote(${note.id})">Edit</button>
            <button onclick="deleteNote(${note.id})">X</button>
        `;

        notesContainer.appendChild(div);
    });

    info.textContent = `Total Notes: ${notes.length}`;
}

// ---------- SEARCH & SORT ----------
searchInput.addEventListener("input", renderNotes);
sortSelect.addEventListener("change", renderNotes);

// ---------- EXPORT ----------
exportBtn.addEventListener("click", () => {
    const dataStr = JSON.stringify(notes, null, 2);
    const blob = new Blob([dataStr], { type: "application/json" });

    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "notes.json";
    a.click();
});

// ---------- IMPORT ----------
importFile.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();

    reader.onload = function (event) {
        try {
            const importedNotes = JSON.parse(event.target.result);
            if (Array.isArray(importedNotes)) {
                notes = importedNotes;
                saveNotes();
                renderNotes();
            }
        } catch {
            alert("Invalid JSON file");
        }
    };

    reader.readAsText(file);
});

// ---------- INIT ----------
renderNotes();