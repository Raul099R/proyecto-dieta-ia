const express = require('express');
const router = express.Router();
const dieta = require('../controladores/dietaControlador');
const auth = require('../middlewares/authMiddleware');


router.post('/recomendar', auth, dieta.recomendar);

module.exports = router;
