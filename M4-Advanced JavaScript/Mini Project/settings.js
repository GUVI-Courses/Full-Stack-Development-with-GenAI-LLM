// Settings Sync - File Persistence

const fs = require("fs/promises");
const path = require("path");

const filePath = path.join(__dirname, "settings.json");

async function loadSettings() {
    try {
        const data = await fs.readFile(filePath, "utf-8");
        return JSON.parse(data);
    } catch (err) {
        if (err.code !== "ENOENT") {
            throw err;
        }

        console.log("No existing settings found, using defaults");

        return {
            theme: "Light",
            notifications: true
        };
    }
}

async function saveSettings(settings) {
    await fs.writeFile(filePath, JSON.stringify(settings, null, 2));

    console.log("Settings saved: ", settings);
}

async function updateSettings(key, value) {
    const settings = await loadSettings();

    settings[key] = value;

    await saveSettings(settings);
}

async function showSettings() {
    const settings = await loadSettings();

    console.log("\nCurrent Settings: ", settings);
}

module.exports = {
    loadSettings,
    saveSettings,
    updateSettings,
    showSettings
};