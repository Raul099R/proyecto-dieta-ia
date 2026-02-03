const express = require('express');
const router = express.Router();
const auth = require('../middlewares/authMiddleware');
const {
  agregarAlimento,
  obtenerAlimentos,
  eliminarAlimento
} = require('../controladores/alimentoControlador');

router.post('/', auth, agregarAlimento);
router.get('/', auth, obtenerAlimentos);
router.delete('/:id', auth, eliminarAlimento);

module.exports = router;
