const fs = require("fs");

const FILE = "produtos.json";

function carregarProdutos() {
  if (!fs.existsSync(FILE)) {
    fs.writeFileSync(FILE, JSON.stringify([]));
  }
  return JSON.parse(fs.readFileSync(FILE));
}

function salvarProdutos(produtos) {
  fs.writeFileSync(FILE, JSON.stringify(produtos, null, 2));
}

module.exports = {
  carregarProdutos,
  salvarProdutos
};
