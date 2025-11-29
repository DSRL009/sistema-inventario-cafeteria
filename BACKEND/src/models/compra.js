const mongoose = require("mongoose");

const compraSchema = new mongoose.Schema({
  fecha: Date,
  montoTotal: Number,
  idProveedor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Proveedor"
  }
});

module.exports = mongoose.model("Compra", compraSchema);
