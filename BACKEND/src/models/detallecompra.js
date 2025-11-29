const mongoose = require("mongoose");

const detalleCompraSchema = new mongoose.Schema({
  idCompra: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Compra"
  },
  idProducto: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Producto"
  }
});

module.exports = mongoose.model("DetalleCompra", detalleCompraSchema);
