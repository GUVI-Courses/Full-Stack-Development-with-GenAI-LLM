// Scenario 6: Entry Point — Tying All Modules Together

const {
    calculateTotal,
    calculateTax,
    applyDiscount,
    calculateShipping,
    calculateGrandTotal,
    calculateDiscount
} = require("./salesCalc");

const { formatCompact } = require("./currencyFormat");

const config = require("./dashboardConfig");

const { recordVisit, getPeakVisitors } = require("./visiterCount");

const logger = require("./activityLogger");

const subtotal = calculateTotal(1500, 2);

const discounted = applyDiscount(subtotal, 10);

const grandTotal = calculateGrandTotal(
    discounted,
    calculateTax(discounted),
    calculateShipping(discounted)
);

console.log("Store: ", config.storeName);

console.log("Grand Total: ", formatCompact(grandTotal));

logger.info("Dashboard Loaded");

console.log("Visitor count: ", recordVisit());

console.log("Peak Visitor: ", getPeakVisitors());