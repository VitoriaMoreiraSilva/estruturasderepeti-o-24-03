let senhaCorreta = "1234";
let tentativas = ["1111", "1234", "1432"];

let i = 0;
let acessoLiberado = false;

while (i < tentativas.length) {
  console.log("Tentativa " + (i + 1) + ": " + tentativas[i]);

  if (tentativas[i] === senhaCorreta) {
    console.log("Senha correta!");
    acessoLiberado = true;
  } else {
    console.log("Senha incorreta!");
  }

  i++;
}

if (acessoLiberado) {
  console.log("Tentativa validada. Bem-vindo a sua conta.");
} else {
  console.log("Nenhuma tentativa válida. Acesso bloqueado.");
}