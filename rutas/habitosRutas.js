const express = require('express');
const router = express.Router();
const auth = require('../middlewares/authMiddleware');
const { guardarHabitos } = require('../controladores/habitosControlador');

router.post('/', auth, guardarHabitos);

module.exports = router;
