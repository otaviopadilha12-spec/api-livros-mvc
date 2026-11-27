function erroHandler(erro, req, res, next) {
  const status = erro.status || 500;
  const mensagem = status === 500 ? 'Erro interno do servidor' : erro.message;

  // Loga o erro no terminal se for um erro interno (500)
  if (status === 500) {
    console.error(erro);
  }

  res.status(status).json({ erro: mensagem });
}

module.exports = erroHandler;