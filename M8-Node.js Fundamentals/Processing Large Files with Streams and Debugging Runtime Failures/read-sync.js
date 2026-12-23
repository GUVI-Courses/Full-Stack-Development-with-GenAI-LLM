const fs = require("fs");

const data = fs.readFileSync("large-log.txt", "utf-8");

console.log("Character Count:", data.length);
console.log("Done reading.");