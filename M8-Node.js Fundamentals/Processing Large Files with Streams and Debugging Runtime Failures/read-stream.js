const fs = require("fs");

const readStream = fs.createReadStream("large-log.txt", "utf-8");

let totalCharacters = 0;

readStream.on("data", (chunk) => {
    console.log(`Received chunk: ${chunk.length} characters`);
    totalCharacters += chunk.length;
});

readStream.on("end", () => {
    console.log("Finished reading.");
    console.log("Total Characters:", totalCharacters);
});