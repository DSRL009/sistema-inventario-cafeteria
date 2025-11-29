const express = require("express");
const router = express.Router();
const detalleCtrl = require("../controllers/detalle_compra.controller.js");

router.get("/", detalleCtrl.getDetallesCompra);

module.exports = router;
