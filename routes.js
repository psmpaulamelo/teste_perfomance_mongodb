const express = require('express');
const router = express.Router();
const { criarUsuario, listarUsuarios } = require('./api/src/controllers/userController.js');

router.post('/', criarUsuario);
router.get('/', listarUsuarios);

module.exports = router;
