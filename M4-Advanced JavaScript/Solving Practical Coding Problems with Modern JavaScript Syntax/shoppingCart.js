// Shopping Cart Analysis

const cart = [
    { name: "Laptop", price: 5000 },
    { name: "Mouse", price: 1200 },
    { name: "Keyboard", price: 1800 }
];

const total = cart.reduce((sum, item) => sum + item.price, 0);

const expensiveItem = cart.find(item => item.price > 2500);

console.log(total);
console.log(expensiveItem);