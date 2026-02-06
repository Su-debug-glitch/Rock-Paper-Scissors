function getComputerChoice() {
    const options = ["rock", "paper", "scissors"];
    
    const randomIndex = Math.floor(Math.random() * options.length);

    return options[randomIndex];
}
//getComputerChoice();

function getHumanChoice() {
    const valid = ["rock", "paper", "scissors"];

    while (true) {

    let userInput = prompt("Write your choice: rock, paper or scissors:");

    let choice = userInput.trim().toLowerCase();

    if (valid.includes(choice)) {
        return choice;
    } 

    alert("Invalid option! Please write rock, paper or scissors.");
}

}
//getHumanChoice();

let humanScore = 0;
let computerScore = 0;

function playRound(humanChoice, computerChoice) {

    if (humanChoice === computerChoice) {
        console.log("It's a tie!");
        console.log("HUMAN: ", humanScore);
        console.log("COMPUTER: ", computerScore);
        return;
    }

    if (
        (humanChoice === "rock" && computerChoice === "scissors") ||
        (humanChoice === "paper" && computerChoice === "rock") || 
        (humanChoice === "scissors" && computerChoice === "paper")
    ){
        console.log("You WIN!", humanChoice, " beats ", computerChoice);
        humanScore++;
    } else {
        console.log("You LOSE!", computerChoice, " beats ", humanChoice);
        computerScore++;
    }

    console.log("HUMAN: ", humanScore);
    console.log("COMPUTER: ", computerScore);

}

//const humanSelection = getHumanChoice();
//const computerSelection = getComputerChoice();

//playRound(humanSelection, computerSelection);

function playGame() {

    for(let i = 1; i <= 5; i++) {
        let humanChoice = getHumanChoice();
        let computerChoice = getComputerChoice();
        playRound(humanChoice, computerChoice);
    }

    if (humanScore > computerScore) {
        console.log("Human wins the game.");
    } else if (computerScore > humanScore) {
        console.log("Computer wins the game.");
    } else {
        console.log("It's a tie! Nobody wins.");
    }

    humanScore = 0;
    computerScore = 0;

}
playGame();