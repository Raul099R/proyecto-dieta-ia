const express = require('express');
const router = express.Router();
const auth = require('../controladores/authControlador');

router.post('/registro', auth.registro);
router.post('/login', auth.login);
router.post('/recuperar', auth.recuperar);
module.exports = router;
