const AlertaStock = require('../models/alertastock');
const Producto = require('../models/producto');

// ======================================
//   OBTENER TODAS LAS ALERTAS
// ======================================
exports.getAlertas = async (req, res) => {
    try {
        const alertas = await AlertaStock.find().populate("idProducto");
        res.json(alertas);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// ======================================
//   RESOLVER ALERTA SIN MODIFICAR STOCK
// ======================================
exports.resolverAlerta = async (req, res) => {
    try {
        const alerta = await AlertaStock.findByIdAndUpdate(
            req.params.id,
            { estado: "resuelto" },
            { new: true }
        );
        res.json(alerta);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// ======================================
//   REPONER STOCK + RESOLVER ALERTA
// ======================================
exports.reponerStock = async (req, res) => {
    try {
        const { cantidad } = req.body;

        if (!cantidad || cantidad <= 0) {
            return res.status(400).json({ error: "Cantidad inválida" });
        }

        // Encontrar alerta
        const alerta = await AlertaStock.findById(req.params.id);
        if (!alerta) {
            return res.status(404).json({ error: "Alerta no encontrada" });
        }

        // Encontrar producto
        const producto = await Producto.findById(alerta.idProducto);
        if (!producto) {
            return res.status(404).json({ error: "Producto no encontrado" });
        }

        // Aumentar stock
        producto.stockActual += cantidad;
        await producto.save();

        // Resolver alerta
        alerta.estado = "resuelto";
        await alerta.save();

        res.json({
            message: "Stock repuesto y alerta resuelta",
            producto,
            alerta
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
