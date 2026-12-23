// Scenario 2: Session Manager with Private Token

function createSession() {
    let token = null;

    return {
        login(user) {
            token = "TOKEN_" + user;
            console.log("Logged in: ", user);
        },

        logout() {
            token = null;
            console.log("Logged Out");
        },

        isAuthenticated() {
            return token !== null;
        }
    };
}

const userA = createSession();
const userB = createSession();

userA.login("Alice");

console.log("User A authenticated: ", userA.isAuthenticated());
console.log("User B authenticated: ", userB.isAuthenticated());

userA.logout();

console.log("User A authenticated: ", userA.isAuthenticated());
console.log("Direct Access: ", userA.token);