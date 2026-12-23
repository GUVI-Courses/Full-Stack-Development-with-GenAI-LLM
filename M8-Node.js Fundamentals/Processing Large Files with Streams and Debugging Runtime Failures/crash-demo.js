const fs = require("fs");

const data = fs.readFileSync("missing.txt", "utf-8");

console.log(data);




const fs = require("fs");

try {
    const data = fs.readFileSync("missing.txt", "utf-8");
    console.log(data);
} catch (error) {
    console.log("Error:", error.message);
}

console.log("Program continues after the error.");