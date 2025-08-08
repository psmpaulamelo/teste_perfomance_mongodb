require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const userRoutes = require('./routes.js');  // ajuste o caminho se precisar

const app = express();
app.use(express.json());

// prefixo para rotas de usuário
app.use('/api/users', userRoutes);

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('✅ Conectado ao MongoDB');
    app.listen(process.env.PORT, () =>
      console.log(`🚀 Servidor rodando em http://localhost:${process.env.PORT}`)
    );
  })
  .catch(err => console.error('Erro ao conectar:', err));

module.exports = app;
