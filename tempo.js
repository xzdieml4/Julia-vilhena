// ---------------- Fogos tipo Disney ----------------
const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});

class Particle {
  constructor(x, y, color, velocity) {
    this.x = x;
    this.y = y;
    this.color = color;
    this.velocity = velocity;
    this.alpha = 1;
    this.life = 80 + Math.random() * 40;
    this.size = 2 + Math.random() * 2;
  }
  update() {
    this.x += this.velocity.x;
    this.y += this.velocity.y;
    this.alpha -= 0.015;
    this.life--;
  }
  draw() {
    ctx.save();
    ctx.globalAlpha = this.alpha;
    ctx.fillStyle = this.color;
    ctx.shadowBlur = 15;
    ctx.shadowColor = this.color;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

let particles = [];
function createFirework(x, y) {
  const colors = ["#ffffff", "#cceeff", "#99ddff", "#e0f7ff"];
  const count = 60;
  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = Math.random() * 5 + 1.5;
    particles.push(new Particle(
      x,
      y,
      colors[Math.floor(Math.random() * colors.length)],
      { x: Math.cos(angle) * speed, y: Math.sin(angle) * speed }
    ));
  }
}

function animateFireworks() {
  ctx.fillStyle = "rgba(0,0,0,0.15)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  particles.forEach((p, i) => {
    if (p.life <= 0) {
      particles.splice(i, 1);
    } else {
      p.update();
      p.draw();
    }
  });

  requestAnimationFrame(animateFireworks);
}

animateFireworks();
setInterval(() => {
  const x = Math.random() * canvas.width;
  const y = Math.random() * canvas.height * 0.2;
  createFirework(x, y);
}, 1200);

// ---------------- Contador de namoro ----------------
const contador = document.getElementById("contador");
const inicioNamoro = new Date("2025-06-02T13:57:00"); // coloque a data de início do namoro

function atualizarContador() {
  const agora = new Date();
  let diff = agora - inicioNamoro;

  const dias = Math.floor(diff / (1000 * 60 * 60 * 24));
  const horas = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutos = Math.floor((diff / (1000 * 60)) % 60);
  const segundos = Math.floor((diff / 1000) % 60);

  contador.textContent = `${dias} dias, ${horas}h ${minutos}m ${segundos}s`;
}

setInterval(atualizarContador, 1000);
atualizarContador();
