const express = require("express");
const router = express.Router();
const ventaCtrl = require("../controllers/venta.controller");

router.get("/", ventaCtrl.getVentas);
router.get("/:id", ventaCtrl.getVentaById);
router.post("/", ventaCtrl.createVenta);
router.delete("/:id", ventaCtrl.deleteVenta);

module.exports = router;
