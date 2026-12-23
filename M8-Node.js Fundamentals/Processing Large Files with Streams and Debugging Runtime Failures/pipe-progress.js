const fs = require("fs");

const readStream = fs.createReadStream("large-log.txt");
const writeStream = fs.createWriteStream("large-log-copy2.txt");

let bytes = 0;

readStream.on("data", (chunk) => {
    bytes += chunk.length;
    process.stdout.write(`\rBytes Copied: ${bytes}`);
});

readStream.pipe(writeStream);

writeStream.on("finish", () => {
    console.log("\nCopy completed.");
});