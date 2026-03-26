const fs = require("fs");

const ARQUIVO = "corrida.json";
const CAVALOS = ["Cavalo 1", "Cavalo 2", "Cavalo 3", "Cavalo 4", "Cavalo 5"];

function inicializarArquivo() {
  if (!fs.existsSync(ARQUIVO)) {
    fs.writeFileSync(ARQUIVO, JSON.stringify([], null, 2));
  }
}

function lerApostas() {
  const dados = fs.readFileSync(ARQUIVO, "utf-8");
  return JSON.parse(dados || "[]");
}

function guardarApostas(apostas) {
  fs.writeFileSync(ARQUIVO, JSON.stringify(apostas, null, 2));
}

module.exports = {
  CAVALOS,
  inicializarArquivo,
  lerApostas,
  guardarApostas
};