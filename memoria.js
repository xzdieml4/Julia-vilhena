const jogo = document.querySelector('.jogo-memoria');
const musica = document.getElementById('musicaMemoria');
musica.play();

// Lista de imagens (adicione suas imagens na pasta fotos/memoria/)
const imagens = ['foto1.jpeg','foto2.jpeg','foto3.jpeg','foto4.jpeg','foto5.jpeg','foto6.jpeg','foto7.jpeg','foto8.jpeg'];
let cartasDuplicadas = [...imagens, ...imagens];
cartasDuplicadas.sort(() => 0.5 - Math.random());

cartasDuplicadas.forEach(imgSrc => {
  const carta = document.createElement('div');
  carta.classList.add('carta');
  carta.innerHTML = `
    <div class="front"></div>
    <div class="back"><img src="fotos/memoria/${imgSrc}" alt="Foto"></div>
  `;
  jogo.appendChild(carta);
});

let primeiraCarta = null;
let segundaCarta = null;
let bloqueio = false;

jogo.addEventListener('click', e => {
  const clicada = e.target.closest('.carta');
  if (!clicada || clicada.classList.contains('flipped') || bloqueio) return;

  clicada.classList.add('flipped');

  if (!primeiraCarta) {
    primeiraCarta = clicada;
  } else {
    segundaCarta = clicada;
    bloqueio = true;

    const primeiraImg = primeiraCarta.querySelector('img').src;
    const segundaImg = segundaCarta.querySelector('img').src;

    if (primeiraImg === segundaImg) {
      primeiraCarta = null;
      segundaCarta = null;
      bloqueio = false;
      checkFim();
    } else {
      setTimeout(() => {
        primeiraCarta.classList.remove('flipped');
        segundaCarta.classList.remove('flipped');
        primeiraCarta = null;
        segundaCarta = null;
        bloqueio = false;
      }, 1000);
    }
  }
});

function checkFim() {
  const todasCartas = document.querySelectorAll('.carta');
  if ([...todasCartas].every(c => c.classList.contains('flipped'))) {
    alert('Parabéns! Você completou o jogo! 🎉');
  }
}

document.getElementById('voltarBtn').addEventListener('click', () => {
  window.location.href = 'index.html';
});
