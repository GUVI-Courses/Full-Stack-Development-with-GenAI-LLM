// Scenario 2: Currency Formatting Module

function formatCurrency(amount) {
    return "$" + amount.toFixed(2);
}

function formatPercentage(value) {
    return value.toFixed(1) + "%";
}

function formatCompact(amount) {
    if (amount >= 1000) {
        return "$" + (amount / 1000).toFixed(1) + "k";
    }

    return formatCurrency(amount);
}

module.exports = {
    formatCurrency,
    formatPercentage,
    formatCompact
};