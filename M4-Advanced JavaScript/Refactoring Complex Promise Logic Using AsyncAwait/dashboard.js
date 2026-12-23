// Part 2: Dashboard Loading Flow

// Scenario 3 & 4: Promise Chaining and Async/Await

function fetchUser(userId) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("User: ", userId);
            resolve({ userId, name: "Param" });
        }, 1000);
    });
}

function fetchUserPosts(user) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("Posts: ", user.name);
            resolve({ ...user, posts: ["Post A", "Post B"] });
        }, 1000);
    });
}


// Scenario 3: Dashboard Loading Flow Using Chained .then()

/*
fetchUser("USR001")
    .then((user) => fetchUserPosts(user))
    .then((dashboardData) => {
        console.log("Dashboard: ", dashboardData);
    })
    .catch((err) => {
        console.log("Failed: ", err);
    });
*/


// Scenario 4: Same Dashboard Flow Using Async/Await

async function loadDashboard(userId) {
    try {
        const user = await fetchUser(userId);
        const dashboardData = await fetchUserPosts(user);

        console.log("Dashboard: ", dashboardData);
    } catch (err) {
        console.log("Failed: ", err);
    }
}

loadDashboard("USR001");