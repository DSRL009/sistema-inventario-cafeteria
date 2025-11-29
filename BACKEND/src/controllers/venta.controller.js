const Venta = require('../models/venta');
const DetalleVenta = require('../models/detalleventa');
const Producto = require('../models/producto');
const AlertaStock = require('../models/alertastock');
const Movimiento = require('../models/movimiento');
const Empleado = require('../models/empleado'); // <-- aunque no lo uses, esto registra el modelo


// ======================================
//   OBTENER TODAS LAS VENTAS
// ======================================
exports.getVentas = async (req, res) => {
    try {
        const ventas = await Venta.find()
            .populate("idEmpleado")
            .populate("idCliente");

        res.json(ventas);
    } catch (error) {
        console.error("❌ ERROR EN VENTA:", error);
        res.status(500).json({ error: error.message });
    }
};

// ======================================
//   OBTENER VENTA POR ID
// ======================================
exports.getVentaById = async (req, res) => {
    try {
        const venta = await Venta.findById(req.params.id)
            .populate("idEmpleado")
            .populate("idCliente");

        const detalles = await DetalleVenta.find({ idVenta: req.params.id })
            .populate("idProducto");

        const ventaFinal = {
            _id: venta._id,
            fecha: venta.fecha,
            montoTotal: venta.montoTotal,
            idCliente: venta.idCliente,
            detalles: detalles.map(d => {
                // Por si en la BD el campo no se llama exactamente precioUnitario
                const precioUnit =
                    d.precioUnitario !== undefined && d.precioUnitario !== null
                        ? d.precioUnitario
                        : d.precio !== undefined && d.precio !== null
                            ? d.precio
                            : 0;

                return {
                    nombreProducto: d.idProducto.nombre,
                    cantidad: d.cantidad,
                    precioUnitario: precioUnit,
                    total: precioUnit * d.cantidad
                };
            })
        };

        res.json(ventaFinal);

    } catch (error) {
        console.error("❌ ERROR EN VENTA:", error);
        res.status(500).json({ error: error.message });
    }
};




// ======================================
//   CREAR VENTA
// ======================================
exports.createVenta = async (req, res) => {
    try {
        const { fecha, montoTotal, tipoPago, idEmpleado, idCliente, detalles } = req.body;

        if (!Array.isArray(detalles) || detalles.length === 0) {
            return res.status(400).json({ error: "Debes enviar al menos un detalle de venta" });
        }

        // Crear venta
        const venta = new Venta({ fecha, montoTotal, tipoPago, idEmpleado, idCliente });
        await venta.save();

        // Procesar detalles de venta
        for (const item of detalles) {
            const { idProducto, cantidad, precioUnitario } = item;

            if (!idProducto || idProducto === "undefined") {
                return res.status(400).json({ error: "idProducto inválido en los detalles" });
            }

            await DetalleVenta.create({
                idVenta: venta._id,
                idProducto,
                cantidad,
                precioUnitario,
            });

            const producto = await Producto.findById(idProducto);
            producto.stockActual -= cantidad;
            await producto.save();

            await Movimiento.create({
                idProducto,
                tipo: "salida",
                cantidad,
                motivo: "venta"
            });

            if (producto.stockActual <= producto.stockMinimo) {
                await AlertaStock.create({
                    fechaAlerta: new Date(),
                    estado: "pendiente",
                    idProducto,
                });
            }
        }

        res.json({ message: "Venta registrada con éxito", venta });

    } catch (error) {
        console.error("❌ ERROR EN VENTA:", error);
        res.status(500).json({ error: error.message });
    }
};
// ======================================
//   ELIMINAR VENTA
// ======================================
exports.deleteVenta = async (req, res) => {
    try {
        await Venta.findByIdAndDelete(req.params.id);
        await DetalleVenta.deleteMany({ idVenta: req.params.id });

        res.json({ message: "Venta eliminada con todos sus detalles" });

    } catch (error) {
        console.error("❌ ERROR EN VENTA:", error);
        res.status(500).json({ error: error.message });
    }
};
