const express = require('express');
const router = express.Router();
const { obtenerReportes } = require('../controladores/reportesControlador');

router.get('/', obtenerReportes);

module.exports = router;
