const express = require("express");
const router = express.Router();
const alertaCtrl = require("../controllers/alertastock.controller.js");

router.get("/", alertaCtrl.getAlertas);
router.put("/:id/resolver", alertaCtrl.resolverAlerta);
router.put("/:id/reponer", alertaCtrl.reponerStock);

module.exports = router;
