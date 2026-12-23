console.log(process.argv);


const args = process.argv.slice(2);
console.log(args);


const args = process.argv.slice(2);

console.log(args);

const name = args[0];

function greet(name) {
    console.log(`Hello, ${name}!`);
}

greet(name);



const args = process.argv.slice(2);

console.log(args);

const name = args[0];

function greet(name) {
    if (!name) {
        console.log("Please provide a name. Usage: node cliTool.js <name>");
        return;
    }

    console.log(`Hello, ${name}!`);
}

greet(name);


const args = process.argv.slice(2);

console.log(args);

const name = args[0];

function greet(name) {
    if (!name) {
        console.log("Please provide a name. Usage: node cliTool.js <name>");
        return;
    }

    console.log(`Hello, ${name}!`);
}

const age = args[1];

function showProfile(name, age) {
    if (!name || !age) {
        console.log("Usage: node cliTool.js <name> <age>");
        return;
    }

    console.log(`Hello, ${name}! You are ${age} years old.`);
}

showProfile(name, age);


console.log("This line ends with an automatic newline.");
process.stdout.write("This line does NOT end with a newline. ");
process.stdout.write("See how this continues on the same line.\n");


const uppercaseFlag = args.includes("--uppercase");

function formattedGreeting(name, uppercase) {
    const message = `Welcome, ${name}!`;

    if (uppercase) {
        process.stdout.write(message.toUpperCase() + "\n");
    } else {
        process.stdout.write(message + "\n");
    }
}

formattedGreeting(name, uppercaseFlag);



function greet(name) {
    if (!name) {
        console.log("Please provide a name. Usage: node cliTool.js <name>");
        process.exit(1);
    }

    console.log(`Hello, ${name}!`);
}