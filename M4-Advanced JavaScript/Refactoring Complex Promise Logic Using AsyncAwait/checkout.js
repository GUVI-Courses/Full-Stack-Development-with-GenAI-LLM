// Part 1: Order Checkout Flow

// Scenario 1 & 2: Promise Chaining and Async/Await

function validateCart(cartId) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("Cart valid: ", cartId);
            resolve({ cartId, total: 2499 });
        }, 1000);
    });
}

function chargePayment(order) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("Paid: ", order.total);
            resolve({ ...order, paymentId: "PAY123" });
        }, 1000);
    });
}

function createShipment(order) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("Shipped: ", order.paymentId);
            resolve({ ...order, shipmentId: "SHIP456" });
        }, 1000);
    });
}


// Scenario 1: Order Checkout Flow Using Chained .then()

/*
validateCart("CART001")
    .then((order) => chargePayment(order))
    .then((order) => createShipment(order))
    .then((finalOrder) => {
        console.log("Done: ", finalOrder);
    })
    .catch((err) => {
        console.log("Failed: ", err);
    });
*/


// Scenario 2: Same Checkout Flow Using Async/Await

async function checkout(cartId) {
    try {
        const order1 = await validateCart(cartId);
        const order2 = await chargePayment(order1);
        const finalOrder = await createShipment(order2);

        console.log("Done: ", finalOrder);
    } catch (err) {
        console.log("Failed: ", err);
    }
}

checkout("CART001");