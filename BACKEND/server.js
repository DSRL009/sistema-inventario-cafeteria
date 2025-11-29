const express = require("express");
const cors = require("cors");
const connectDB = require("./src/config/database.js");

require("dotenv").config();

// IMPORTAR RUTAS
const categoriaRoutes = require("./src/routes/categoria.routes.js");
const productoRoutes = require("./src/routes/producto.routes.js");
const clienteRoutes = require("./src/routes/cliente.routes.js");
const ventaRoutes = require("./src/routes/venta.routes.js");
const compraRoutes = require("./src/routes/compra.routes.js");
const alertaRoutes = require("./src/routes/alertaStock.routes.js");
const movimientoRoutes = require("./src/routes/movimiento.routes.js");

// CREAR APP  <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<
// MUY IMPORTANTE: debe ir ANTES DE app.use()
const app = express();

// MIDDLEWARES
app.use(cors());
app.use(express.json());

// CONEXIÓN BD
connectDB();

// RUTAS
app.use("/categorias", categoriaRoutes);
app.use("/productos", productoRoutes);
app.use("/clientes", clienteRoutes);
app.use("/ventas", ventaRoutes);
app.use("/compras", compraRoutes);
app.use("/alertas", alertaRoutes);
app.use("/movimientos", movimientoRoutes); // <<--- AQUI SI VA

// PUERTO
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
