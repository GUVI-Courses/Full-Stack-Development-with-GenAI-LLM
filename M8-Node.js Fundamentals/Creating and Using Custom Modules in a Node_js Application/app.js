const mathUtils = require('./mathUtils');

console.log(mathUtils.add(5, 3));
console.log(mathUtils.subtract(5, 3));

const mathUtils = require('./mathUtils');
const greetUtils = require('./greetUtils');

console.log(mathUtils.add(4, 6));
console.log(mathUtils.multiply(4, 6));
console.log(greetUtils.greetMorning("Alice"));
console.log(greetUtils.greetEvening("Bob"));


const { add, multiply } = require('./mathUtils');
const { greetMorning } = require('./greetUtils');

console.log(add(2, 2));
console.log(multiply(3, 3));
console.log(greetMorning("Charlie"));


const { add, multiply } = require('./utils/mathUtils');
const { greetMorning } = require('./utils/greetUtils');

console.log(add(7, 8));
console.log(multiply(7, 8));
console.log(greetMorning("Diana"));



const Person = require('./utils/Person');

const p1 = new Person("Ethan", 20);
console.log(p1.describe());