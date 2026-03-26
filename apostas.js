const { lerApostas, guardarApostas } = require("./utils");

function registarAposta(nome, cavalo) {
  const apostas = lerApostas();

  const nomeNormalizado = nome.trim().toLowerCase();

  const jaExiste = apostas.some(
    a => a.nome.toLowerCase() === nomeNormalizado
  );

  if (jaExiste) {
    console.log("❌ Este jogador já apostou!");
    return false;
  }

  apostas.push({ nome: nome.trim(), cavalo });
  guardarApostas(apostas);

  return true;
}

module.exports = { registarAposta };