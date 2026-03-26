const { lerApostas, guardarApostas, CAVALOS } = require("./utils");

function sortearCorrida() {
  const apostas = lerApostas();

  if (apostas.length === 0) {
    console.log("❌ Não há apostas.");
    return;
  }

  const vencedor = CAVALOS[Math.floor(Math.random() * CAVALOS.length)];

  console.log("\n🏁 Cavalo vencedor:", vencedor);

  const vencedores = apostas.filter(a => a.cavalo === vencedor);

  if (vencedores.length > 0) {
    console.log("\n🎉 Vencedores:");
    vencedores.forEach(v => console.log("- " + v.nome));
  } else {
    console.log("\n😢 Ninguém ganhou.");
  }

  guardarApostas([]);
  console.log("\n🔄 Nova corrida pronta!");
}

module.exports = { sortearCorrida };