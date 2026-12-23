const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'data.json');

console.log(filePath);


const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'data.json');

const rawData = fs.readFileSync(filePath);

console.log(rawData);


const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'data.json');

const rawData = fs.readFileSync(filePath, 'utf-8');
console.log(rawData);

const jsonData = JSON.parse(rawData);
console.log(jsonData);



const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'wrongfile.json');

try {
    const rawData = fs.readFileSync(filePath, 'utf-8');
    const jsonData = JSON.parse(rawData);

    console.log(jsonData);
} catch (error) {
    console.log("Error reading file:", error.message);
}




const filePath = path.join(__dirname, 'data.json');


function writeData(data) {
    const jsonString = JSON.stringify(data, null, 2);

    fs.writeFileSync(filePath, jsonString);

    console.log("Data written successfully");
}

const newData = {
    users: [
        { id: 1, name: "Alice", age: 26 },
        { id: 2, name: "Bob", age: 30 },
        { id: 3, name: "Charlie", age: 22 }
    ]
};

writeData(newData);


function updateUserAge(id, newAge) {

    const rawData = fs.readFileSync(filePath, 'utf-8');
    const jsonData = JSON.parse(rawData);

    const user = jsonData.users.find(u => u.id === id);

    if (!user) {
        console.log("User not found");
        return;
    }

    user.age = newAge;

    fs.writeFileSync(filePath, JSON.stringify(jsonData, null, 2));

    console.log(`User ${id} updated to age ${newAge}`);
}

updateUserAge(2, 31);




function addUser(newUser) {

    const rawData = fs.readFileSync(filePath, 'utf-8');
    const jsonData = JSON.parse(rawData);

    jsonData.users.push(newUser);

    fs.writeFileSync(filePath, JSON.stringify(jsonData, null, 2));

    console.log("New user added");
}

addUser({
    id: 4,
    name: "Diana",
    age: 28
});






function isJsonFile(file) {
    return path.extname(file) === '.json';
}

console.log(isJsonFile(filePath));
console.log(isJsonFile('notes.txt'));
console.log("File name only:", path.basename(filePath));