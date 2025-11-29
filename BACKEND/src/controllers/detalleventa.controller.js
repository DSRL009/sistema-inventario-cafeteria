const DetalleVenta = require('../models/detalleventa');

exports.getDetallesVenta = async (req, res) => {
    try {
        const detalles = await DetalleVenta.find().populate("idProducto idVenta");
        res.json(detalles);
    } catch (error) {
        console.error("❌ ERROR EN DETALLEVENTA:", error);
        res.status(500).json({ error: error.message });
    }
};
