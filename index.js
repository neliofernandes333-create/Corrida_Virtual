const readline = require("readline");

const { CAVALOS, inicializarArquivo } = require("./utils");
const { registarAposta } = require("./apostas");
const { sortearCorrida } = require("./corrida");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function menu() {
  console.log("\n🏇 CORRIDA VIRTUAL");
  console.log("1 - Apostar");
  console.log("2 - Sortear corrida");
  console.log("3 - Sair");

  rl.question("\nEscolhe uma opção: ", (opcao) => {
    switch (opcao) {
      case "1":
        apostar();
        break;
      case "2":
        sortearCorrida();
        menu();
        break;
     case "3":
  console.log("\n Até à próxima!");
  rl.close();
  break;;
      default:
        console.log("Opção inválida.");
        menu();
    }
  });
}

function apostar() {
  rl.question("Nome do jogador: ", (nome) => {
    if (!nome.trim()) {
      console.log("Nome inválido.");
      return menu();
    }

    console.log("\nCavalos disponíveis:");
    CAVALOS.forEach((c, i) => console.log(`${i + 1} - ${c}`));

    rl.question("Escolhe um cavalo (1-5): ", (input) => {

      const numero = parseInt(input);
      let cavaloEscolhido = null;

      if (!isNaN(numero) && numero >= 1 && numero <= 5) {
        cavaloEscolhido = CAVALOS[numero - 1];
      }

      if (!cavaloEscolhido) {
        console.log("❌ Cavalo inválido.");
        return menu();
      }

      const sucesso = registarAposta(nome, cavaloEscolhido);

      if (sucesso) {
        console.log(`✅ ${nome} apostou em ${cavaloEscolhido}`);
      }

      menu();
    });
  });
}

// Start
inicializarArquivo();
menu();