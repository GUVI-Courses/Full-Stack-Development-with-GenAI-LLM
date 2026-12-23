// Notes App - File Persistence

const fs = require("fs/promises");
const path = require("path");

const filePath = path.join(__dirname, "notes.json");

async function loadNotes() {
    try {
        const data = await fs.readFile(filePath, "utf-8");
        return JSON.parse(data);
    } catch (err) {
        if (err.code !== "ENOENT") {
            throw err;
        }

        console.log("No existing notes found, starting fresh");
        return [];
    }
}

async function saveNotes(notes) {
    await fs.writeFile(filePath, JSON.stringify(notes, null, 2));

    console.log("Notes saved: ", notes.length);
}

async function addNote(text) {
    const notes = await loadNotes();

    notes.push({
        id: Date.now(),
        text
    });

    await saveNotes(notes);
}

async function showNotes() {
    const notes = await loadNotes();

    console.log("\nCurrent Notes: ", notes);
}

async function deleteNote(id) {
    const notes = await loadNotes();

    const updated = notes.filter(note => note.id !== id);

    if (updated.length === notes.length) {
        console.log("Note Not Found");
        return;
    }

    await saveNotes(updated);
}

module.exports = {
    loadNotes,
    saveNotes,
    addNote,
    showNotes,
    deleteNote
};