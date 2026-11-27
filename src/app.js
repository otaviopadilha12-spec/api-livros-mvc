const express = require('express');
const livrosRoutes = require('./routes/livros.routes');
const erroHandler = require('./middlewares/erroHandler');

const app = express();

// Permite que o Express entenda JSON no corpo da requisição
app.use(express.json());

// Rota principal
app.use('/api/livros', livrosRoutes);

// Tratamento para rotas não encontradas (404)
app.use((req, res) => {
  res.status(404).json({ erro: 'Recurso não encontrado' });
});

// Middleware global de erros (deve ser o último)
app.use(erroHandler);

module.exports = app;