const { carregarProdutos, salvarProdutos } = require("./produtos");


function gerarId(produtos) {
  return produtos.length > 0
    ? Math.max(...produtos.map(p => p.id)) + 1
    : 1;
}


function adicionarProduto(produto) {
  const produtos = carregarProdutos();
  produto.id = gerarId(produtos);
  produtos.push(produto);
  salvarProdutos(produtos);
}


function listarProdutos() {
  return carregarProdutos();
}


function buscarProduto(termo) {
  const produtos = carregarProdutos();
  return produtos.filter(
    p =>
      p.id == termo ||
      p.nome.toLowerCase().includes(termo.toLowerCase())
  );
}


function atualizarProduto(id, novosDados) {
  const produtos = carregarProdutos();
  const produto = produtos.find(p => p.id == id);

  if (!produto) return false;

  produto.nome = novosDados.nome || produto.nome;
  produto.categoria = novosDados.categoria || produto.categoria;
  produto.quantidade =
    novosDados.quantidade !== undefined
      ? Number(novosDados.quantidade)
      : produto.quantidade;
  produto.preco =
    novosDados.preco !== undefined
      ? Number(novosDados.preco)
      : produto.preco;

  salvarProdutos(produtos);
  return true;
}


function excluirProduto(id) {
  const produtos = carregarProdutos();
  const index = produtos.findIndex(p => p.id == id);

  if (index === -1) return false;

  produtos.splice(index, 1);
  salvarProdutos(produtos);
  return true;
}

module.exports = {
  adicionarProduto,
  listarProdutos,
  buscarProduto,
  atualizarProduto,
  excluirProduto
};
