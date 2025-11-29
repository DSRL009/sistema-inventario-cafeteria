const mongoose = require("mongoose");

const empleadoSchema = new mongoose.Schema({
  nombre: String,
  cargo: String,
  telefono: String
});

module.exports = mongoose.model("Empleado", empleadoSchema);
