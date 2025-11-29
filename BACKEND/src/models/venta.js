const mongoose = require("mongoose");

const ventaSchema = new mongoose.Schema({
  fecha: Date,
  montoTotal: Number,
  tipoPago: String,
  idEmpleado: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Empleado",
    default:null
  },
  idCliente: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Cliente"
  }
});

module.exports = mongoose.model("Venta", ventaSchema);
