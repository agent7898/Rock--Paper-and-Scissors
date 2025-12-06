function playGame(i){
    console.log("Round ", i);
    function playRound(humanChoice, computerChoice) {
    // your code here!
    }

    const humanSelection = getHumanChoice();
    const computerSelection = getComputerChoice();

    playRound(humanSelection, computerSelection);
}
let i=1;
while(i != 5) playGame(i);