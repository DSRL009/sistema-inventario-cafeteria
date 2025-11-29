const Compra = require('../models/compra');
const DetalleCompra = require('../models/detallecompra');
const Producto = require('../models/producto');
const AlertaStock = require('../models/alertastock');
const Movimiento = require('../models/movimiento'); // <<--- AÑADIDO


// =====================================================
// GET todas las compras
// =====================================================
exports.getCompras = async (req, res) => {
    try {
        const compras = await Compra.find()
            .populate("idProveedor");

        res.json(compras);
    } catch (error) {
        console.error("❌ ERROR EN COMPRA:", error);
        res.status(500).json({ error: error.message });
    }
};

// =====================================================
// GET compra por ID con detalles
// =====================================================
exports.getCompraById = async (req, res) => {
    try {
        const compra = await Compra.findById(req.params.id)
            .populate("idProveedor");

        const detalles = await DetalleCompra.find({ idCompra: req.params.id })
            .populate("idProducto");

        res.json({ compra, detalles });
    } catch (error) {
        console.error("❌ ERROR EN COMPRA:", error);
        res.status(500).json({ error: error.message });
    }
};

// =====================================================
// Crear compra
// =====================================================
exports.createCompra = async (req, res) => {
    try {
        const { fecha, montoTotal, idProveedor, detalles } = req.body;

        // Crear compra
        const compra = new Compra({ fecha, montoTotal, idProveedor });
        await compra.save();

        // Procesar detalles
        for (const item of detalles) {
            const { idProducto, cantidad, precioUnitario } = item;

            // Guardar detalle
            await DetalleCompra.create({
                idCompra: compra._id,
                idProducto,
                cantidad,
                precioUnitario,
            });

            // Aumentar stock
            const producto = await Producto.findById(idProducto);
            producto.stockActual += cantidad;
            await producto.save();

            // Registrar movimiento (AJUSTE QUE PEDISTE)
            await Movimiento.create({
                idProducto,
                tipo: "entrada",
                cantidad,
                motivo: "compra"
            });

            // Si el stock ya no está crítico → resolver alerta
            if (producto.stockActual > producto.stockMinimo) {
                await AlertaStock.updateMany(
                    { idProducto, estado: "pendiente" },
                    { estado: "resuelto" }
                );
            }
        }

        res.json({ message: "Compra registrada con éxito", compra });
        
    } catch (error) {
        console.error("❌ ERROR EN COMPRA:", error);
        res.status(500).json({ error: error.message });
    }
};

// =====================================================
// Eliminar compra
// =====================================================
exports.deleteCompra = async (req, res) => {
    try {
        await Compra.findByIdAndDelete(req.params.id);
        await DetalleCompra.deleteMany({ idCompra: req.params.id });

        res.json({ message: "Compra eliminada con todos sus detalles" });
    } catch (error) {
        console.error("❌ ERROR EN COMPRA:", error);
        res.status(500).json({ error: error.message });
    }
};
