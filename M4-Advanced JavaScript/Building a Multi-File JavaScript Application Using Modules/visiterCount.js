// Scenario 4: Module Caching / Singleton State — Visitor Counter Module

let visitors = 0;
let peakVisitors = 0;

function recordVisit() {
    visitors++;

    if (visitors > peakVisitors) {
        peakVisitors = visitors;
    }

    return visitors;
}

function getPeakVisitors() {
    return peakVisitors;
}

function resetVisitors() {
    visitors = 0;
    console.log("Visitor count reset");
}

module.exports = {
    recordVisit,
    getPeakVisitors,
    resetVisitors
};