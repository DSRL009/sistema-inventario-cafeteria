const express = require("express");
const router = express.Router();
const compraCtrl = require("../controllers/compra.controller.js");

router.get("/", compraCtrl.getCompras);
router.get("/:id", compraCtrl.getCompraById);
router.post("/", compraCtrl.createCompra);
router.delete("/:id", compraCtrl.deleteCompra);

module.exports = router;
