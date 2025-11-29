const mongoose = require("mongoose");

const proveedorSchema = new mongoose.Schema({
  nombre: String,
  ruc: String,
  telefono: String,
  direccion: String,
  email: String
});

module.exports = mongoose.model("Proveedor", proveedorSchema);
