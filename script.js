/* MATRIX BACKGROUND */
const canvas = document.getElementById("matrix");
const ctx = canvas.getContext("2d");

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resize();
window.addEventListener("resize", resize);

const letters = "01ABCDEFGHIJKLMNOPQRSTUVWXYZ@#$%";
const fontSize = 16;
let columns = Math.floor(canvas.width / fontSize);
let drops = Array(columns).fill(1);

function drawMatrix() {
  ctx.fillStyle = "rgba(0,0,0,0.05)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "#00ff00";
  ctx.font = fontSize + "px monospace";

  drops.forEach((y, i) => {
    const text = letters[Math.floor(Math.random() * letters.length)];
    ctx.fillText(text, i * fontSize, y * fontSize);

    if (y * fontSize > canvas.height && Math.random() > 0.95) {
      drops[i] = 0;
    }
    drops[i]++;
  });
}
setInterval(drawMatrix, 33);

/* TERMINAL TEXT */
const terminalLines = [
  "Initializing system...",
  "Loading modules...",
  "Decrypting data packets...",
  "Establishing secure tunnel...",
  "Access granted ✔"
];

let line = 0;
let char = 0;
const terminal = document.getElementById("terminalText");

function typeTerminal() {
  if (line < terminalLines.length) {
    if (char < terminalLines[line].length) {
      terminal.innerHTML += terminalLines[line][char++];
      setTimeout(typeTerminal, 50);
    } else {
      terminal.innerHTML += "<br>";
      char = 0;
      line++;
      setTimeout(typeTerminal, 400);
    }
  }
}
typeTerminal();

/* FAKE SCAN */
let progress = 0;
const scanStatus = document.getElementById("scanStatus");

setInterval(() => {
  if (progress < 100) {
    progress++;
    scanStatus.textContent = `Scanning network... ${progress}%`;
  } else {
    scanStatus.textContent = "Scan complete ✔ Secure";
  }
}, 80);

/* LOGIN */
function login() {
  alert("ACCESS GRANTED (Demo Only)");
}

/* HACKER TYPER */
const hackerCode = `
function exploitSystem() {
  let access = false;
  const firewall = ["AES", "RSA", "SHA-256"];

  for (let layer of firewall) {
    console.log("Bypassing " + layer + " encryption...");
  }

  access = true;
  return access;
}

while (true) {
  scanNetwork();
  injectPayload();
  establishBackdoor();
}
`;

let codeIndex = 0;
const typer = document.getElementById("hackerTyper");

document.addEventListener("keydown", () => {
  if (codeIndex < hackerCode.length) {
    typer.textContent += hackerCode.slice(codeIndex, codeIndex + 5);
    codeIndex += 5;
    typer.scrollTop = typer.scrollHeight;
  }
});