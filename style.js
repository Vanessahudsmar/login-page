
const usuarioCorreto = "vanessa";
const senhaCorreta = "12345";

document.getElementById("loginForm").addEventListener("submit", function(event) {
  event.preventDefault();

  const usuario = document.getElementById("usuario").value;
  const senha = document.getElementById("senha").value;
  const mensagem = document.getElementById("mensagem");

  if (usuario === usuarioCorreto && senha === senhaCorreta) {
    mensagem.style.color = "green";
    mensagem.textContent = "Login realizado com sucesso!";
  } else {
    mensagem.style.color = "red";
    mensagem.textContent = "Usuário ou senha incorretos!";
  }
});
