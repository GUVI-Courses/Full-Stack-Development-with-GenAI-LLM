process.on("uncaughtException", (err) => {
    console.log("Caught globally:", err.message);
});

console.log("Application Started");

setTimeout(() => {
    console.log(testVariable);
}, 1000);

console.log("Waiting...");