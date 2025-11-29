let noteInput = document.getElementById("noteInput");
let saveBtn = document.getElementById("saveBtn");
let notesList = document.getElementById("notesList");
let searchBar = document.getElementById("searchBar");
let themeToggle = document.getElementById("themeToggle");

window.onload = showNotes;

// Save note
saveBtn.addEventListener("click", () => {
    let notes = JSON.parse(localStorage.getItem("notes") || "[]");

    if (noteInput.value.trim() === "") return;

    notes.push(noteInput.value);
    localStorage.setItem("notes", JSON.stringify(notes));
    
    noteInput.value = "";
    showNotes();
});

// Display notes
function showNotes(searchText = "") {
    let notes = JSON.parse(localStorage.getItem("notes") || "[]");
    notesList.innerHTML = "";

    notes
        .filter(n => n.toLowerCase().includes(searchText.toLowerCase()))
        .forEach((note, index) => {
            notesList.innerHTML += `
                <div class="note">
                    <p>${note}</p>
                    <div class="btns">
                        <button class="edit" onclick="editNote(${index})">Edit</button>
                        <button class="delete" onclick="deleteNote(${index})">Delete</button>
                    </div>
                </div>`;
        });
}

// Edit note
function editNote(index) {
    let notes = JSON.parse(localStorage.getItem("notes"));
    noteInput.value = notes[index];
    deleteNote(index);
}

// Delete note
function deleteNote(index) {
    let notes = JSON.parse(localStorage.getItem("notes"));
    notes.splice(index, 1);
    localStorage.setItem("notes", JSON.stringify(notes));
    showNotes();
}

// Search
searchBar.addEventListener("input", () => {
    showNotes(searchBar.value);
});

// Theme toggle
themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    themeToggle.textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";
});
