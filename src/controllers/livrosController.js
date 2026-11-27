const LivroModel = require('../models/livroModel');

const LivrosController = {
  listar(req, res, next) {
    try {
      res.status(200).json(LivroModel.listar());
    } catch (erro) { next(erro); }
  },

  buscar(req, res, next) {
    try {
      res.status(200).json(LivroModel.buscarPorId(req.params.id));
    } catch (erro) { next(erro); }
  },

  criar(req, res, next) {
    try {
      res.status(201).json(LivroModel.criar(req.body));
    } catch (erro) { next(erro); }
  },

  atualizar(req, res, next) {
    try {
      res.status(200).json(LivroModel.atualizar(req.params.id, req.body));
    } catch (erro) { next(erro); }
  },

  remover(req, res, next) {
    try {
      LivroModel.remover(req.params.id);
      res.status(204).send(); // 204 = Sucesso, sem conteúdo para retornar
    } catch (erro) { next(erro); }
  }
};

module.exports = LivrosController;