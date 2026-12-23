const fs = require("fs");

const stream = fs.createReadStream("missing.txt");

stream.on("error", (err) => {
    console.log("Stream Error:", err.message);
});


function calculateAverage(numbers){

    let total = 0;

    for (let i = 0; i < numbers.length; i++) {
        total += numbers[i];
        console.log("i =", i, "numbers[i] =", numbers[i], "total =", total);
    }

    return total / numbers.length;
}
const scores = [80, 90, 100];

console.log("Average:", calculateAverage(scores));