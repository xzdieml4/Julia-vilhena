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
  const colors = ["#ffffff","#cceeff","#99ddff","#e0f7ff"];
  const count = 60;
  for (let i=0;i<count;i++){
    const angle=Math.random()*Math.PI*2;
    const speed=Math.random()*5+1.5;
    particles.push(new Particle(x,y,colors[Math.floor(Math.random()*colors.length)],{x:Math.cos(angle)*speed,y:Math.sin(angle)*speed}));
  }
}

function animateFireworks() {
  ctx.fillStyle="rgba(0,0,0,0.15)";
  ctx.fillRect(0,0,canvas.width,canvas.height);
  particles.forEach((p,i)=>{
    if(p.life<=0){particles.splice(i,1);} else {p.update(); p.draw();}
  });
  requestAnimationFrame(animateFireworks);
}
animateFireworks();
setInterval(()=>{
  const x=Math.random()*canvas.width;
  const y=Math.random()*canvas.height*0.1;
  createFirework(x,y);
},1200);

// ---------------- Botão voltar ----------------
const voltarBtn = document.getElementById("voltarBtn");
voltarBtn.addEventListener("click", () => {
  // Redireciona para a página principal (index.html)
  window.location.href = "index.html";
});

