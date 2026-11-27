// Simulando um banco de dados em memória
let livros = [
  { id: 1, titulo: "Dom Casmurro", autor: "Machado de Assis", ano: 1899 },
  { id: 2, titulo: "O Hobbit", autor: "J.R.R. Tolkien", ano: 1937 }
];
let proximoId = 3;

class LivroModel {
  static listar() {
    return livros;
  }

  static buscarPorId(id) {
    const livro = livros.find(l => l.id === Number(id));
    if (!livro) {
      const erro = new Error('Livro não encontrado');
      erro.status = 404;
      throw erro;
    }
    return livro;
  }

  static criar(dados) {
    const novoLivro = { id: proximoId++, ...dados };
    livros.push(novoLivro);
    return novoLivro;
  }

  static atualizar(id, dados) {
    const index = livros.findIndex(l => l.id === Number(id));
    if (index === -1) {
      const erro = new Error('Livro não encontrado');
      erro.status = 404;
      throw erro;
    }
    livros[index] = { ...livros[index], ...dados, id: Number(id) };
    return livros[index];
  }

  static remover(id) {
    const index = livros.findIndex(l => l.id === Number(id));
    if (index === -1) {
      const erro = new Error('Livro não encontrado');
      erro.status = 404;
      throw erro;
    }
    livros.splice(index, 1);
  }
}

module.exports = LivroModel;