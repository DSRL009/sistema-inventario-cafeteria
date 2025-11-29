const express = require("express");
const router = express.Router();
const productoCtrl = require("../controllers/producto.controller");

router.get("/", productoCtrl.getProductos);
router.get("/:id", productoCtrl.getProductoById);
router.post("/", productoCtrl.createProducto);
router.put("/:id", productoCtrl.updateProducto);
router.delete("/:id", productoCtrl.deleteProducto);

module.exports = router;
