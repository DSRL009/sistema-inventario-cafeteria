const mongoose = require("mongoose");

const detalleVentaSchema = new mongoose.Schema({
  cantidad: Number,
  precioUnitario: Number,
  idVenta: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Venta"
  },
  idProducto: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Producto"
  }
});

module.exports = mongoose.model("DetalleVenta", detalleVentaSchema);
