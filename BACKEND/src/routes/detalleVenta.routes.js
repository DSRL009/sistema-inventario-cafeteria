const express = require("express");
const router = express.Router();
const detalleCtrl = require("../controllers/detalle_venta.controller.js");

router.get("/", detalleCtrl.getDetallesVenta);

module.exports = router;
