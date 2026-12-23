// Scenario 1: Named Exports — Sales Calculation Module

function calculateTotal(price, qty) {
    return price * qty;
}

function calculateTax(amount) {
    return amount * 0.18;
}

function calculateDiscount(amount, percent) {
    return amount * (percent / 100);
}

function applyDiscount(amount, percent) {
    return amount - calculateDiscount(amount, percent);
}

function calculateShipping(amount) {
    return amount > 2000 ? 0 : 99;
}

function calculateGrandTotal(amount, tax, shipping) {
    return amount + tax + shipping;
}

module.exports = {
    calculateTotal,
    calculateTax,
    calculateDiscount,
    applyDiscount,
    calculateShipping,
    calculateGrandTotal
};