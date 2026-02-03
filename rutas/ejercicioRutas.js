const express = require('express');
const router = express.Router();
const auth = require('../middlewares/authMiddleware');
const { guardarPreferencias } = require('../controladores/ejercicioControlador');

router.post('/', auth, guardarPreferencias);

module.exports = router;
