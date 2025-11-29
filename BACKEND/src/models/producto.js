const mongoose = require("mongoose");

const productoSchema = new mongoose.Schema({
  nombre: String,
  tipo: String,
  unidadMedida: String,
  stockActual: Number,
  stockMinimo: Number,
  precioUnitario: Number,
  idCategoria: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Categoria"
  }
});

module.exports = mongoose.model("Producto", productoSchema);
