const fs = require("fs");

const readStream = fs.createReadStream("large-log.txt");
const writeStream = fs.createWriteStream("large-log-copy.txt");

readStream.pipe(writeStream);

writeStream.on("finish", () => {
    console.log("File copied successfully.");
});