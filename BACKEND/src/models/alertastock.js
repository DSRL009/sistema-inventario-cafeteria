const mongoose = require("mongoose");

const alertaSchema = new mongoose.Schema({
  fechaAlerta: Date,
  estado: String,
  idProducto: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Producto"
  }
});

module.exports = mongoose.model("AlertaStock", alertaSchema);
