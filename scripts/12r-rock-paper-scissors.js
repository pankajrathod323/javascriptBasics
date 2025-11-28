let score = JSON.parse(localStorage.getItem('score')) || {
  wins: 0,
  losses: 0,
  ties: 0
};
updateScoreElement();
let isAutoPlaying=false;
let intervalId;
function autoPlay(){
   if (!isAutoPlaying){
     intervalId = setInterval(()=>{
      const playerMove=pickComputerMove();
      playGame(playerMove);
    },1000);
    isAutoPlaying=true;
    document.querySelector('.js-auto-play-button').innerHTML='Stop Playing';
   } else{
     clearInterval(intervalId);
     isAutoPlaying=false;
     document.querySelector('.js-auto-play-button').innerHTML='Auto Play';
   }
  }

 document.querySelector('.js-rock-button').addEventListener('click',()=>{
  playGame('rock');
 });

 
 document.querySelector('.js-paper-button').addEventListener('click',()=>{
  playGame('paper');
 });

 
 document.querySelector('.js-scissors-button').addEventListener('click',()=>{
  playGame('scissors');
 });

 document.querySelector('.js-reset-score-button').addEventListener('click',()=>{
  resetScore();
 })

 document.querySelector('.js-auto-play-button').addEventListener('click',()=>{
  const buttonElement= document.querySelector('.js-auto-play-button');
  buttonElement.innerHTML='Stop Playing';
  autoPlay();
  
 })

 document.body.addEventListener('keydown', (event) =>{
    console.log(event.key);
     if (event.key==='r'){
      playGame('rock');
     }
     else if (event.key==='p'){
      playGame('paper');
     }
     else if (event.key==='s'){
      playGame('scissors');
     }
     else if (event.key==='a'){
      autoPlay();
     }
     else if (event.key===' '){
      resetScore();
     }
 });

function playGame(playerMove) {
  const computerMove = pickComputerMove();
  let result = '';

  if (playerMove === 'scissors') {
    if (computerMove === 'rock') {
      result = 'You lose.';
    } else if (computerMove === 'paper') {
      result = 'You win.';
    } else {
      result = 'Tie.';
    }
  } else if (playerMove === 'paper') {
    if (computerMove === 'rock') {
      result = 'You win.';
    } else if (computerMove === 'paper') {
      result = 'Tie.';
    } else {
      result = 'You lose.';
    }
  } else {
    if (computerMove === 'rock') {
      result = 'Tie.';
    } else if (computerMove === 'paper') {
      result = 'You lose.';
    } else {
      result = 'You win.';
    }
  }

  if (result === 'You win.') {
    score.wins += 1;
  } else if (result === 'You lose.') {
    score.losses += 1;
  } else {
    score.ties += 1;
  }

  localStorage.setItem('score', JSON.stringify(score));
  updateScoreElement();
  document.querySelector('.js-result').innerHTML = result;
  document.querySelector('.js-moves').innerHTML = `You <img src="Images/${playerMove}-emoji.png" class="move-icon"> <img src="Images/${computerMove}-emoji.png" class="move-icon" > computer`;
}

function updateScoreElement() {
  document.querySelector('.js-score').innerHTML = `Wins: ${score.wins}, Losses: ${score.losses}, Ties: ${score.ties}`;
}

function resetScore() {
  score = { wins: 0, losses: 0, ties: 0 };
  localStorage.removeItem('score');
  updateScoreElement();
}

function pickComputerMove() {
  const randomNumber = Math.random();
  if (randomNumber < 1 / 3) {
    return 'rock';
  } else if (randomNumber < 2 / 3) {
    return 'paper';
  } else {
    return 'scissors';
  }
}
