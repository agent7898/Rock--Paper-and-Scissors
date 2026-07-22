let humanScore = 0;
let computerScore = 0;

function init(){
    humanScore = 0;
    computerScore = 0;
    choiceDiv.textContent = ``;
}

const rockButton = document.querySelector("#rock")
const paperButton = document.querySelector("#paper")
const scissorsButton = document.querySelector("#scissors")

rockButton.addEventListener("click",(event) => {
    const humanChoice = "rock"
    playRound(humanChoice, getComputerChoice());
});
paperButton.addEventListener("click",(event) => {
    const humanChoice = "paper"
    playRound(humanChoice, getComputerChoice());
});
scissorsButton.addEventListener("click",(event) => {
    const humanChoice = "scissors";
    playRound(humanChoice, getComputerChoice());
});

const scoresDiv = document.querySelector("div.scores")
const choiceDiv = document.querySelector("div.choices")

function playRound(humanChoice, computerChoice) {
    choiceDiv.textContent = `HUMAN CHOICE: ${humanChoice}, COMPUTER CHOICE: ${computerChoice}`;
    if(humanChoice == computerChoice){
        scoresDiv.textContent = `DRAW\n Scores:\nComputer: ${computerScore}, Human: ${humanScore}`;
    }else if(humanChoice == "rock" && computerChoice == "scissors"){
        scoresDiv.textContent = `HUMAN WINS!\n Scores:\nComputer: ${computerScore}, Human: ${++humanScore}`;
    }else if(humanChoice == "scissors" && computerChoice == "rock"){
        scoresDiv.textContent = `COMPUTER WINS\n Scores:\nComputer: ${++computerScore}, Human: ${humanScore}`;
    }else if(humanChoice == "rock" && computerChoice == "paper"){
        scoresDiv.textContent = `COMPUTER WINS\n Scores:\nComputer: ${++computerScore}, Human: ${humanScore}`;
    }else if(humanChoice == "paper" && computerChoice == "rock"){
        scoresDiv.textContent = `HUMAN WINS!\n Scores:\nComputer: ${computerScore}, Human: ${++humanScore}`;
    }else if(humanChoice == "paper" && computerChoice == "scissors"){
        scoresDiv.textContent = `COMPUTER WINS\n Scores:\nComputer: ${++computerScore}, Human: ${humanScore}`;
    }else if(humanChoice == "scissors" && computerChoice == "paper"){
        scoresDiv.textContent = `HUMAN WINS!\n Scores:\nComputer: ${computerScore}, Human: ${++humanScore}`;
    }

    if(humanScore == 5){
        scoresDiv.textContent = `Human wins FinalScores: Computer: ${computerScore}, Human: ${humanScore}`;
        init()
    }else if(computerScore == 5){
        scoresDiv.textContent = `Computer wins FinalScores: Computer: ${computerScore}, Human: ${humanScore}`;
        init()
    }
}

function getComputerChoice(){
    const Cchoice = Math.random();
    if (Cchoice < 1/3) return "rock";
    if (Cchoice < 2/3) return "paper";
    return "scissors";
}