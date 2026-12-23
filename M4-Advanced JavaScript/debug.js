// Scenario 1: Reading a Stack Trace from an Uncaught Error

function validateOrder(order) {
    return calculatePrice(order);
}

function calculatePrice(order) {
    return applyDiscount(order);
}

function applyDiscount(order) {
    if (!order.items || order.items.length === 0) {
        throw new Error("Cannot price an empty order");
    }

    return order.items.length * 199;
}

validateOrder({ items: [] });