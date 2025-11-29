const express = require("express");
const router = express.Router();
const movimientoCtrl = require("../controllers/movimiento.controller.js");

router.get("/", movimientoCtrl.getMovimientos);

module.exports = router;
