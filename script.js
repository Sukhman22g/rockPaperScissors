const choices = ['rock', 'paper', 'scissor'];
let humanScore = 0 ;
let computerScore = 0 ;

function getComputerChoice(){
    let computerSelection = Math.floor(Math.random()* choices.length);
    return choices[computerSelection] ;
}

function getHumanChoice(){
    let humanSelection = prompt('Please enter your valid choice (rock, paper, scissor)').toLowerCase();
    return humanSelection ;
}

function playRound(humanSelection, computerSelection){

    
    if (computerSelection === humanSelection){
        return 'draw';
    } else if (
        (computerSelection === 'rock' && humanSelection ==='paper') ||
        (computerSelection === 'scissor' && humanSelection === 'rock') ||
        (computerSelection === 'paper' && humanSelection === 'scissor')
    ){
        return 'win';
    } else {
        return 'lose';
    }
}

function playGame(){
    for ( let i = 1 ; i <= 5 ; i++){

        const humanSelection = getHumanChoice();
        const computerSelection = getComputerChoice();

        console.log(`Round ${i}`);
        console.log(`You chose = ${humanSelection}`) ;
        console.log(`Your Opponent chose = ${computerSelection}`);

        const result = playRound(computerSelection, humanSelection);
        if (result === 'win'){
            humanScore++ ;
            console.log(`Congratulations! You won round  ${i}!`);
        }else if (result === 'lose'){
            computerScore++ ;
            console.log(`Sorry, You lost round ${i}`) ;
        }else{
            console.log(`Round ${i} is a tie`) ;
        }
    }

    console.log('Game Over');
    console.log(`Your score = ${humanScore}, Opponent Score = ${computerScore}`);
    if (humanScore > computerScore){
        console.log('Congratulations! You won this Game!');
    } else if (humanScore < computerScore){
        console.log('You Lost this Game');
    } else{
        console.log('Game is tie, No one won this match.')
    }
}
playGame();