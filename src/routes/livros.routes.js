const { Router } = require('express');
const LivrosController = require('../controllers/livrosController');
const validarLivro = require('../middlewares/validarLivro');

const router = Router();

// GET /api/livros -> Listar todos
router.get('/', LivrosController.listar);

// GET /api/livros/:id -> Buscar um
router.get('/:id', LivrosController.buscar);

// POST /api/livros -> Criar novo (passa pela validação antes)
router.post('/', validarLivro, LivrosController.criar);

// PUT /api/livros/:id -> Atualizar (passa pela validação antes)
router.put('/:id', validarLivro, LivrosController.atualizar);

// DELETE /api/livros/:id -> Deletar
router.delete('/:id', LivrosController.remover);

module.exports = router;