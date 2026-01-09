const readline = require("readline");
const inventario = require("./inventario");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function menu() {
  console.log(`
 AgilStore - Controle de Inventário 
1. Adicionar Produto
2. Listar Produtos
3. Buscar Produto
4. Atualizar Produto
5. Excluir Produto
6. Sair
`);

  rl.question("Escolha uma opção: ", opcao => {
    switch (opcao) {
      case "1": adicionar(); break;
      case "2": listar(); break;
      case "3": buscar(); break;
      case "4": atualizar(); break;
      case "5": excluir(); break;
      case "6": rl.close(); break;
      default:
        console.log("Opção inválida!");
        menu();
    }
  });
}

function adicionar() {
  rl.question("Nome: ", nome => {
    rl.question("Categoria: ", categoria => {
      rl.question("Quantidade: ", quantidade => {
        rl.question("Preço: ", preco => {
          inventario.adicionarProduto({
            nome,
            categoria,
            quantidade: Number(quantidade),
            preco: Number(preco)
          });
          console.log("✅ Produto adicionado!");
          menu();
        });
      });
    });
  });
}

function listar() {
  const produtos = inventario.listarProdutos();
  produtos.length === 0
    ? console.log("Nenhum produto cadastrado.")
    : console.table(produtos);
  menu();
}

function buscar() {
  rl.question("Buscar por ID ou nome: ", termo => {
    const resultado = inventario.buscarProduto(termo);
    resultado.length === 0
      ? console.log("❌ Produto não encontrado.")
      : console.table(resultado);
    menu();
  });
}

function atualizar() {
  rl.question("ID do produto: ", id => {
    rl.question("Novo nome (Enter para manter): ", nome => {
      rl.question("Nova categoria (Enter para manter): ", categoria => {
        rl.question("Nova quantidade (Enter para manter): ", quantidade => {
          rl.question("Novo preço (Enter para manter): ", preco => {

            const sucesso = inventario.atualizarProduto(id, {
              nome,
              categoria,
              quantidade: quantidade || undefined,
              preco: preco || undefined
            });

            console.log(sucesso
              ? "✅ Produto atualizado!"
              : "❌ Produto não encontrado."
            );
            menu();
          });
        });
      });
    });
  });
}

function excluir() {
  rl.question("ID do produto: ", id => {
    rl.question("Confirmar exclusão? (s/n): ", confirmacao => {
      if (confirmacao.toLowerCase() === "s") {
        const sucesso = inventario.excluirProduto(id);
        console.log(sucesso
          ? "🗑 Produto removido!"
          : "❌ Produto não encontrado."
        );
      }
      menu();
    });
  });
}

menu();
