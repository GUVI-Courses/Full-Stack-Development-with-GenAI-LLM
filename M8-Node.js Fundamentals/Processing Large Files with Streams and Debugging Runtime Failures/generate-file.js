const fs = require("fs");

let data = "";

for (let i = 1; i <= 100000; i++) {
    data += `Log Entry ${i}\n`;
}

fs.writeFileSync("large-log.txt", data);

console.log("Large log file created successfully.");