const cells=document.querySelectorAll(".cell");
const statusText= document.querySelector(".status");
const button=document.querySelector(".btn");
const canvas = document.getElementById("winning-line");
const ctx = canvas.getContext("2d");

canvas.width = 396;
canvas.height = 396;

let options=["","","","","","","","",""];
let currentPlayer="X";
let running=false;

const winConditions=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],
 [1,4,7],[2,5,8],[0,4,8],[2,4,6]];

function initializeGame(){
  cells.forEach(cell =>cell.addEventListener("click",cellClicked)) ;
  button.addEventListener("click",restartGame);
  statusText.textContent=`${currentPlayer}'s Turn `;
  running=true;
  updateStatus();
}
initializeGame();

function cellClicked(){
  const cellIndex= Array.from(cells).indexOf(this);
  if(options[cellIndex]!==""||!running){
    return;
  }
  updateCell(this,cellIndex);
  checkWinner();
}

function updateCell(cell,index){
  options[index]=currentPlayer;
  cell.textContent=currentPlayer;
}

function changePlayer(){
  currentPlayer=(currentPlayer=="X")?"O":"X";
  updateStatus();
  if(currentPlayer==="O"){
    setTimeout(computerMove,800);
  }
}

function checkWinner() {
  let roundwon = false;
  let winCombo = null;

  for (let i = 0; i < winConditions.length; i++) {
    const [a, b, c] = winConditions[i];
    if (options[a] == "" || options[b] == "" || options[c] == "") continue;
    if (options[a] == options[b] && options[b] == options[c]) {
      roundwon = true;
      winCombo = [a,b,c];
      break;
    }
  }

  if (roundwon) {
    statusText.textContent = `${currentPlayer} wins!`;
    running = false;
    drawWinningLine(winCombo);
  }
  else if (!options.includes("")) {
    statusText.textContent = "Draw!";
    running = false;
  }
  else {
    changePlayer(); 
  }
}

function drawWinningLine([a, b, c]) {
  let cellSize = 120;  
  let gap = 12;         
  let offset = 20;     

  
  function getCenter(index) {
    let row = Math.floor(index / 3);
    let col = index % 3;
    let x = offset + col * (cellSize + gap) + cellSize / 2;
    let y = offset + row * (cellSize + gap) + cellSize / 2;
    return [x, y];
  }

  let [x1, y1] = getCenter(a);
  let [x2, y2] = getCenter(c);

  ctx.clearRect(0, 0, canvas.width, canvas.height); 


  let gradient = ctx.createLinearGradient(x1, y1, x2, y2);
  gradient.addColorStop(0, "rgba(255,0,255,0.9)");  
  gradient.addColorStop(1, "rgba(150,0,255,0.9)");   

  ctx.strokeStyle = gradient;
  ctx.shadowColor = "rgba(255,0,255,1)";
  ctx.shadowBlur = 25;
  ctx.lineWidth = 10;

  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}

function computerMove(){
  for(let [a,b,c] of winConditions){
    if(options[a]==="O" && options[b]==="O" && options[c]===""){ makeMove(c); return; }
    if(options[a]==="O" && options[c]==="O" && options[b]===""){ makeMove(b); return; }
    if(options[b]==="O" && options[c]==="O" && options[a]===""){ makeMove(a); return; }
  }

  for(let [a,b,c] of winConditions){
    if(options[a]==="X" && options[b]==="X" && options[c]===""){ makeMove(c); return; }
    if(options[a]==="X" && options[c]==="X" && options[b]===""){ makeMove(b); return; }
    if(options[b]==="X" && options[c]==="X" && options[a]===""){ makeMove(a); return; }
  }

  if(options[4]===""){ makeMove(4); return; }

  let emptyCells = options
    .map((val, index) => val === "" ? index : null)
    .filter(v => v !== null);

  if(emptyCells.length>0){
    let randomIndex = emptyCells[Math.floor(Math.random() * emptyCells.length)];
    makeMove(randomIndex);
  }
}

function makeMove(index){
  let cell = cells[index];
  updateCell(cell,index);
  checkWinner();
}

function restartGame(){
  currentPlayer="X";
  options = ["", "", "", "", "", "", "", "", ""];
  statusText.textContent=`${currentPlayer}'s Turn`;
  cells.forEach(cell=> cell.textContent="");
  running=true;
  updateStatus();
  ctx.clearRect(0,0,canvas.width,canvas.height); }

function updateStatus(){
  if(currentPlayer== "X"){
    statusText.textContent ="Your's Turn (X)";
  } else if( currentPlayer=="O"){
    statusText.textContent ="Computer's Turn (O)";
  }
}
