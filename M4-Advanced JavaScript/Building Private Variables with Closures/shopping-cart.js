// Scenario 3: Shopping Cart with Private Items

function createCart() {
    let items = [];

    return {
        addItem(name, price) {
            items.push({ name, price });
            console.log("Added: ", name);
        },

        removeItem(name) {
            items = items.filter(
                (item) => item.name.toLowerCase() !== name.toLowerCase()
            );

            console.log("Removed: ", name);
        },

        getTotal() {
            return items.reduce((sum, item) => sum + item.price, 0);
        }
    };
}

const cart = createCart();

cart.addItem("Laptop", 5000);
cart.addItem("Mouse", 1899);

cart.removeItem("Mouse");

console.log("Cart Total: ", cart.getTotal());
console.log("Direct Access: ", cart.items);