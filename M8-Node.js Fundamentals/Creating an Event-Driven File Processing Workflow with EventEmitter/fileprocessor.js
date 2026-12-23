const EventEmitter = require('events');

const emitter = new EventEmitter();

emitter.on('greet', () => {
    console.log('Hello! The greet event was triggered.');
});

emitter.emit('greet');



const EventEmitter = require('events');

const emitter = new EventEmitter();

emitter.on('greet', (name) => {
    console.log(`Hello, ${name}! The greet event was triggered.`);
});

emitter.emit('greet', 'Rahul');





const fs = require('fs');
const path = require('path');
const EventEmitter = require('events');

const emitter = new EventEmitter();

const filePath = path.join(__dirname, 'input.txt');

function processFile(filePath) {
    emitter.emit('start', filePath);
}

emitter.on('start', (filePath) => {
    console.log(`Starting to process: ${filePath}`);
});

processFile(filePath);






function processFile(filePath) {
    emitter.emit('start', filePath);

    fs.readFile(filePath, 'utf-8', (err, data) => {
        if (err) {
            emitter.emit('error', err);
            return;
        }

        emitter.emit('dataLoaded', data);
    });
}





emitter.on('dataLoaded', (data) => {
    console.log('File content loaded:');
    console.log(data);
});




emitter.on('dataLoaded', (data) => {

    console.log('File content loaded.');

    const wordCount = data.trim().split(/\s+/).length;
    const upperCaseData = data.toUpperCase();

    emitter.emit('processed', {
        wordCount,
        upperCaseData
    });
});




emitter.on('processed', (result) => {
    console.log(`Word count: ${result.wordCount}`);
    console.log(`Uppercase version: ${result.upperCaseData}`);
});




emitter.on('error', (err) => {
    console.log('An error occurred:', err.message);
});




const filePath = path.join(__dirname, 'missing.txt');




const filePath = path.join(__dirname, 'input.txt');





emitter.on('processed', (result) => {

    console.log(`Word count: ${result.wordCount}`);
    console.log(`Uppercase version: ${result.upperCaseData}`);

    emitter.emit('done');
});



emitter.on('done', () => {
    console.log('Workflow completed successfully.');
});



emitter.once('start', () => {
    console.log('(This one-time listener only runs on the FIRST start event.)');
});

function logExtra() {
    console.log('This is an extra listener that we will remove.');
}

emitter.on('extra', logExtra);

emitter.emit('extra');

emitter.removeListener('extra', logExtra);

emitter.emit('extra');

processFile(filePath);