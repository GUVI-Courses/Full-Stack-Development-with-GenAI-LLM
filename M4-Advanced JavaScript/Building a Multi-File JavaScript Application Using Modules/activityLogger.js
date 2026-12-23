// Scenario 5: Exports Shorthand Style — Activity Logger Module

exports.info = function (msg) {
    console.log("INFO: ", msg);
};

exports.warn = function (msg) {
    console.log("WARN: ", msg);
};

exports.error = function (msg) {
    console.log("ERROR: ", msg);
};