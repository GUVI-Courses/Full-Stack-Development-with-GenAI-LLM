const fs = require("fs");

const writeStream = fs.createWriteStream("summary.txt");

writeStream.write("Node.js Streams Demo\n");
writeStream.write("Writing data using streams.\n");
writeStream.write("Streams are memory efficient.\n");

writeStream.end();

writeStream.on("finish", () => {
    console.log("Summary written successfully.");
});