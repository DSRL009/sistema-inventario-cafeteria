const mongoose = require("mongoose");

const movimientoSchema = new mongoose.Schema({
    fecha: { type: Date, default: Date.now },
    idProducto: { type: mongoose.Schema.Types.ObjectId, ref: "Producto" },
    tipo: String, // "entrada" o "salida"
    cantidad: Number,
    motivo: String // "venta", "compra", "ajuste"
});

module.exports = mongoose.model("Movimiento", movimientoSchema);
