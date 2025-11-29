const mongoose = require("mongoose");

const clienteSchema = new mongoose.Schema({
  nombre: String,
  telefono: String,
  email: String
});

module.exports = mongoose.model("Cliente", clienteSchema);
