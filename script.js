    function getComputerChoice() {

        let numb = Math.floor(Math.random() * 3);

        let choice = "choice";

        if (numb === 0 ) {
            choice = "rock";
        } else if (numb === 1) {
        choice = "paper";
        } else if (numb === 2) {
            choice = "scissors";
        }

        return choice;

    }


const resultado = document.querySelector(".resultado")
const score = document.querySelector(".score")

const rockBtn = document.querySelector("#rock");
const paperBtn = document.querySelector("#paper");
const scissorsBtn = document.querySelector("#scissors");

let humanScore = 0;

let computerScore = 0;

let rounds = 0;

function playRound(humanChoice, computerChoice) {
    humanChoice = humanChoice.toLowerCase();

    if (humanChoice === computerChoice) {
        rounds++;
        resultado.textContent = `
Round ${rounds}
Tie!
Human: ${humanScore}
Computer: ${computerScore}
`;
    } else if (
        (humanChoice === "rock" && computerChoice === "paper") ||
        (humanChoice === "paper" && computerChoice === "scissors") ||
        (humanChoice === "scissors" && computerChoice === "rock")
    ) {
        rounds++;
        computerScore++;
        resultado.textContent = `
Round ${rounds}
You Lose! ${computerChoice} beats ${humanChoice}.
Human: ${humanScore}
Computer: ${computerScore}
`;
    } else {
        rounds++;
        humanScore++;
        resultado.textContent = `
Round ${rounds}
You Win! ${humanChoice} beats ${computerChoice}.
Human: ${humanScore}
Computer: ${computerScore}
`;
    }

    if (humanScore === 5) {
        score.textContent = "You Win The Game! Congrats!";
    } else if (computerScore === 5) {
        score.textContent = "You Lose The Game! Try Again!";
    }
}


rockBtn.addEventListener("click", () => playRound("rock", getComputerChoice()));
paperBtn.addEventListener("click", () => playRound("paper", getComputerChoice()));
scissorsBtn.addEventListener("click", () => playRound("scissors", getComputerChoice()));