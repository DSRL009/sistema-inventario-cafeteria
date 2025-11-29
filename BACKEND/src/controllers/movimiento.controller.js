const Movimiento = require("../models/movimiento.js");

exports.getMovimientos = async (req, res) => {
    try {
        const movimientos = await Movimiento.find()
            .populate("idProducto")
            .sort({ fecha: -1 });

        res.json(movimientos);
    } catch (error) {
        console.error("❌ ERROR EN MOVIMIENTO:", error);
        res.status(500).json({ error: error.message });
    }
};
