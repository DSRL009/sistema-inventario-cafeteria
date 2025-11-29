const express = require("express");
const router = express.Router();

const categoriaCtrl = require("../controllers/categoria.controller.js");

// CRUD
router.get("/", categoriaCtrl.getCategorias);
router.get("/:id", categoriaCtrl.getCategoriaById);
router.post("/", categoriaCtrl.createCategoria);
router.put("/:id", categoriaCtrl.updateCategoria);
router.delete("/:id", categoriaCtrl.deleteCategoria);

module.exports = router;

