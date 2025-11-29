const express = require("express");
const router = express.Router();

const categoriasRoutes = require("./categoria.routes.js");
const productosRoutes = require("./producto.routes.js");
const proveedoresRoutes = require("./proveedor.routes.js");
const comprasRoutes = require("./compra.routes.js");
const detallesCompraRoutes = require("./detalleCompra.routes.js");
const empleadosRoutes = require("./empleado.routes.js");
const clientesRoutes = require("./cliente.routes.js");
const ventasRoutes = require("./venta.routes.js");
const detallesVentaRoutes = require("./detalleVenta.routes.js");
const alertasRoutes = require("./alertaStock.routes.js");

router.use("/categorias", categoriasRoutes);
router.use("/productos", productosRoutes);
router.use("/proveedores", proveedoresRoutes);
router.use("/compras", comprasRoutes);
router.use("/detalles-compra", detallesCompraRoutes);
router.use("/empleados", empleadosRoutes);
router.use("/clientes", clientesRoutes);
router.use("/ventas", ventasRoutes);
router.use("/detalles-venta", detallesVentaRoutes);
router.use("/alertas", alertasRoutes);

module.exports = router;

