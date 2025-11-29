const express = require("express");
const router = express.Router();

const clienteCtrl = require("../controllers/cliente.controller.js");

router.get("/", clienteCtrl.getClientes);
router.get("/:id", clienteCtrl.getClienteById);
router.post("/", clienteCtrl.createCliente);
router.put("/:id", clienteCtrl.updateCliente);
router.delete("/:id", clienteCtrl.deleteCliente);

module.exports = router;
