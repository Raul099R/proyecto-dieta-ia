const express = require('express');
const router = express.Router();
const usuario = require('../controladores/usuarioControlador');
const auth = require('../middlewares/authMiddleware');

router.get('/', auth, usuario.listar);

module.exports = router;
