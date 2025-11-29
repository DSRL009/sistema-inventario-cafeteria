const express = require("express");
const router = express.Router();
const empleadoCtrl = require("../controllers/empleado.controller.js");

router.get("/", empleadoCtrl.getEmpleados);
router.get("/:id", empleadoCtrl.getEmpleadoById);
router.post("/", empleadoCtrl.createEmpleado);
router.put("/:id", empleadoCtrl.updateEmpleado);
router.delete("/:id", empleadoCtrl.deleteEmpleado);

module.exports = router;
