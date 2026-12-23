// Product Inventory Report

const products = [
    { name: "Laptop", stock: 12 },
    { name: "Mouse", stock: 0 },
    { name: "Keyboard", stock: 8 },
    { name: "Monitor", stock: 0 }
];

const available = products.filter(product => product.stock > 0);

const unavailable = products.filter(product => product.stock === 0);

console.log(available);
console.log(unavailable);