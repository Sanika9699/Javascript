//Guessing Game
let maxNum = prompt("Enter maximum number:");
let correctGuess = Math.floor(Math.random()*maxNum + 1);
console.log("Maximum number you can enter:", maxNum);
let guess;
while (true){

    guess = prompt("Enter correct number:");
    if(guess==correctGuess){
        console.log("Congratulations your guess is correct");
        break;
    }
    if(guess=="Quit"){
        console.log("You Quit");
        break;
    }
    if(guess < correctGuess){
        console.log("You enter small number");
    }
    if(guess > correctGuess){
        console.log("you enter larger number");
    }
    
}
