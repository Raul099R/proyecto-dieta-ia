const express = require('express');
const router = express.Router();
const auth = require('../middlewares/authMiddleware');
const { guardarDatos, obtenerDatos } = require('../controladores/datosPersonalesControlador');

router.post('/', auth, guardarDatos);
router.get('/', auth, obtenerDatos);

module.exports = router;
