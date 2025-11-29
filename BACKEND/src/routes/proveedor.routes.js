const express = require("express");
const router = express.Router();
const proveedorCtrl = require("../controllers/proveedor.controller");

router.get("/", proveedorCtrl.getProveedores);
router.get("/:id", proveedorCtrl.getProveedorById);
router.post("/", proveedorCtrl.createProveedor);
router.put("/:id", proveedorCtrl.updateProveedor);
router.delete("/:id", proveedorCtrl.deleteProveedor);

module.exports = router;
