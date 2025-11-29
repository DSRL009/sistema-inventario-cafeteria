const DetalleCompra = require('../models/detallecompra');

exports.getDetallesCompra = async (req, res) => {
    try {
        const detalles = await DetalleCompra.find().populate("idProducto idCompra");
        res.json(detalles);
    } catch (error) {
        console.error("❌ ERROR EN DETALLECOMPRA:", error);
        res.status(500).json({ error: error.message });
    }
};
