
const readLine = require("readline");
const rl = readLine.createInterface({input: process.stdin, output: process.stdout});

let targetNumber = 7;
let attempts = 0;

function checkGuess(guess){
    if(isNaN(guess)){
        throw new Error("That's not a valid number.");
    }
    if(guess === targetNumber){
        return "Correct!";
    }
    else if(guess<targetNumber){
        return "Too Low!";
    }
    else{
        return "Too High";
    }
}

function askGuess(){
    rl.question("Guess a number between 1 and 10: ", function(answer){
        let guess = Number(answer);
        attempts++;
        try{
            let result = checkGuess(guess);
            console.log(result);
            if(result === "Correct!"){
                console.log("You guessed it in "+attempts+" attempts.");
                rl.close();
            }
            else{
                askGuess();
            }
        }
        catch(error){
            console.log("Error:", error.message);
            askGuess();
        }
    });
}

askGuess();
