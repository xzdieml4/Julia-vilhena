const senhaTela = document.getElementById('senhaTela');
const senhaInput = document.getElementById('senhaInput');
const senhaBtn = document.getElementById('senhaBtn');
const conteudo = document.getElementById('conteudo');

const SENHA = "020625";

// Se já digitou a senha corretamente, mostra o conteúdo direto
if (sessionStorage.getItem("acessoLiberado") === "true") {
  senhaTela.style.display = 'none';
  conteudo.style.display = 'block';
}

senhaBtn.addEventListener('click', () => {
  if(senhaInput.value === SENHA){
    senhaTela.style.display = 'none';
    conteudo.style.display = 'block';
    sessionStorage.setItem("acessoLiberado", "true"); // Marca como liberado
  } else {
    alert("Senha incorreta 💔");
    senhaInput.value = '';
  }
});

