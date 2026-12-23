// Refactoring an E-commerce Order Summary Using ES6+ Features

const order = {
    customer: "Alice",
    items: [
        { name: "Laptop", price: 5000 },
        { name: "Mouse", price: 1200 },
        { name: "Keyboard", price: 1800 }
    ]
};

function printOrder(order) {
    const total = order.items.reduce(
        (sum, { price }) => sum + price,
        0
    );

    console.log("Customer Name: ", order.customer);
    console.log("Total: ", total);
}

printOrder(order);