const express = require("express");
const router = express.Router();
const auth = require("../middlewares/authMiddleware");
const { generarPlan } = require("../controladores/iaControlador");

router.post("/generar-plan", auth, generarPlan);

module.exports = router;
