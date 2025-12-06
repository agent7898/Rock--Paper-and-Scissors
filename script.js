function playGame(i){
    console.log("Round " + i);

    function playRound(humanChoice, computerChoice) {
        console.log("Computer choice: " + computerChoice);
        if(humanChoice == computerChoice){
            console.log("draw\nScores: \nComputer: " + computerScore +"\nHuman: " + humanScore);
        }else if(humanChoice == "rock" && computerChoice == "scissors"){
            console.log("Human Wins\nScores: \nComputer: " + computerScore +"\nHuman: " + ++humanScore);
        }else if(humanChoice == "scissors" && computerChoice == "rock"){
            console.log("Computer Wins\nScores: \nComputer: " + ++computerScore +"\nHuman: " + humanScore);
        }else if(humanChoice == "rock" && computerChoice == "paper"){
            console.log("Computer Wins\nScores: \nComputer: " + ++computerScore +"\nHuman: " + humanScore);
        }else if(humanChoice == "paper" && computerChoice == "rock"){
            console.log("Human Wins\nScores: \nComputer: " + computerScore +"\nHuman: " + ++humanScore);
        }else if(humanChoice == "paper" && computerChoice == "scissors"){
            console.log("Computer Wins\nScores: \nComputer: " + ++computerScore +"\nHuman: " + humanScore);
        }else if(humanChoice == "scissors" && computerChoice == "paper"){
            console.log("Human Wins\nScores: \nComputer: " + computerScore +"\nHuman: " + ++humanScore);
        }else{
            console.log("Invalid Human Choice");
        }
    }

    function getHumanChoice(){
        let Hchoice = prompt("Enter your Choice (rock, paper or scissors) : ");
        console.log("Your choice: " + Hchoice);
        return Hchoice;
    }

    function getComputerChoice(){
        const Cchoice = Math.random();
        if (Cchoice < 1/3) return "rock";
        if (Cchoice < 2/3) return "paper";
        return "scissors";
    }

    const humanSelection = getHumanChoice();
    const computerSelection = getComputerChoice();
    
    

    playRound(humanSelection, computerSelection);
}

let i=0; let humanScore = 0; let computerScore = 0;
while(i < 5) playGame(++i);

if(humanScore > computerScore) console.log("Human Wins");
else if(computerScore > humanScore) console.log("Computer Wins");
else console.log("draw");