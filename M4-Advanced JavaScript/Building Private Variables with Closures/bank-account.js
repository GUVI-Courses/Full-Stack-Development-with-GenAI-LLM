// Scenario 1: Bank Account with Private Balance

function createAccount(initialBalance) {
    let balance = initialBalance;

    return {
        deposit(amount) {
            balance += amount;
            console.log("Deposited: ", amount);
        },

        withdraw(amount) {
            if (amount > balance) {
                console.log("Insufficient Funds: ", amount);
                return;
            }

            balance -= amount;
            console.log("Withdrew: ", amount);
        },

        getBalance() {
            return balance;
        }
    };
}

const savings = createAccount(2000);
const checkings = createAccount(500);

savings.deposit(1000);
checkings.withdraw(100);

console.log("Savings: ", savings.getBalance());
console.log("Checkings: ", checkings.getBalance());
console.log("Direct Access: ", savings.balance);