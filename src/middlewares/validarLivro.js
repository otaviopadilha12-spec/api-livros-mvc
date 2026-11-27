const ANO_ATUAL = new Date().getFullYear();

function validarLivro(req, res, next) {
  const { titulo, autor, ano } = req.body;
  const erros = [];

  if (!titulo || typeof titulo !== 'string' || titulo.trim().length < 3) {
    erros.push({ campo: 'titulo', mensagem: 'Título é obrigatório e deve ter no mínimo 3 caracteres.' });
  }

  if (!autor || typeof autor !== 'string' || autor.trim() === '') {
    erros.push({ campo: 'autor', mensagem: 'Autor é obrigatório.' });
  }

  if (!ano || !Number.isInteger(ano) || ano < 1000 || ano > ANO_ATUAL) {
    erros.push({ campo: 'ano', mensagem: `Ano deve ser um número inteiro entre 1000 e ${ANO_ATUAL}.` });
  }

  // Se houver erros, para a requisição aqui e retorna 422 (Unprocessable Entity)
  if (erros.length > 0) {
    return res.status(422).json({ erro: 'Dados inválidos', detalhes: erros });
  }

  next(); // Se estiver tudo certo, segue para o Controller
}

module.exports = validarLivro;