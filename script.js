
const canvas = document.getElementById("simCanvas");
const ctx = canvas.getContext("2d");

function resize() {
  canvas.width = canvas.parentElement.clientWidth;
  canvas.height = canvas.parentElement.clientHeight;
}
window.addEventListener("resize", resize);
resize();

/* 
   DOM ELEMENTS
 */
const pedestrianToggle = document.getElementById("pedestrianToggle");
const aiMessage = document.getElementById("aiMessage");


const grassImg = new Image();
grassImg.src = "grass.jpeg";

const carImg = new Image();
carImg.src = "sport-car.png";

const pedestrianImg = new Image();
pedestrianImg.src = "pedestrian.webp";

/* 
   SIMULATION STATE
 */
let carX = -100;
const carSpeed = 3;

let pedestrianPresent = false;

/* 
   ROAD & CROSSING CONSTANTS
 */
// ROAD
const roadY = 220;
const roadHeight = 90;

// ZEBRA
const zebraWidth = 100;
const zebraStart = canvas.width / 2 - zebraWidth / 2;
const zebraEnd = zebraStart + zebraWidth;

// SIGNAL & STOP LINE
const pedestrianSignalX = zebraStart - 50;
const carStopLine = pedestrianSignalX - 30;



function drawGrass() {
  if (grassImg.complete) {
    ctx.drawImage(grassImg, 0, 0, canvas.width, canvas.height);
  }
}


function drawRoad() {
  ctx.fillStyle = "#424242";
  ctx.fillRect(0, roadY, canvas.width, roadHeight);

 
  ctx.strokeStyle = "#ffffff";
  ctx.setLineDash([20, 15]);
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(0, roadY + roadHeight / 2);
  ctx.lineTo(canvas.width, roadY + roadHeight / 2);
  ctx.stroke();
  ctx.setLineDash([]);

  
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(carStopLine, roadY);
  ctx.lineTo(carStopLine, roadY + roadHeight);
  ctx.stroke();
}


function drawCrossing() {
  ctx.fillStyle = "#ffffff";
  for (let i = zebraStart; i <= zebraEnd; i += 18) {
    ctx.fillRect(i, roadY + 5, 10, roadHeight - 10);
  }
}


function drawPedestrianSignal() {
  ctx.fillStyle = pedestrianPresent ? "red" : "green";
  ctx.beginPath();
  ctx.arc(pedestrianSignalX, roadY + roadHeight / 2, 10, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#000";
ctx.font = "13px Arial";
ctx.fillText("Pedestrian Signal", pedestrianSignalX - 45, roadY - 15);


  ctx.fillStyle = "#000";
  ctx.font = "12px Arial";
}


function drawCar() {
  ctx.drawImage(carImg, carX, roadY + 20, 90, 40);
}


function drawPedestrian() {
  if (pedestrianPresent) {
    ctx.drawImage(
  pedestrianImg,
  zebraStart + zebraWidth / 2 - 22,
  roadY - 65,
  44,
  60
);

  }
}


function aiDecision() {
  const carFront = carX + 90;

  const carBeforeStopLine = carFront < carStopLine;
  const carInsideZebra =
    carFront >= zebraStart && carX <= zebraEnd;

  // If car already entered zebra → allow it to clear
  if (carInsideZebra) {
    aiMessage.innerText =
      "AI Status: Vehicle clearing crossing safely.";
    return true;
  }

  // If pedestrian present AND car is BEFORE stop line → stop
  if (pedestrianPresent && carBeforeStopLine) {
    aiMessage.innerText =
      "AI Status: Pedestrian detected. Vehicle stopped before crossing.";
    return false;
  }

  aiMessage.innerText =
    "AI Status: No pedestrian detected. Vehicles moving safely.";
  return true;
}


function update() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  drawGrass();
  drawRoad();
  drawCrossing();
  drawPedestrianSignal();
  drawPedestrian();
  drawCar();

  const effectiveSpeed =
  pedestrianPresent && carX < carStopLine ? 1 : carSpeed;

if (aiDecision()) {
  carX += effectiveSpeed;
}


  if (carX > canvas.width + 100) {
    carX = -100;
  }

  requestAnimationFrame(update);
}


pedestrianToggle.addEventListener("change", () => {
  pedestrianPresent = pedestrianToggle.checked;
});


update();
