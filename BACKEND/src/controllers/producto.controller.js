const Producto = require('../models/producto');

exports.getProductos = async (req, res) => {
    try {
        const productos = await Producto.find().populate("idCategoria");
        res.json(productos);
    } catch (error) {
        console.error("❌ ERROR EN PRODUCTO:", error);
        res.status(500).json({ error: error.message });
    }
};

exports.getProductoById = async (req, res) => {
    try {
        const producto = await Producto.findById(req.params.id).populate("idCategoria");
        res.json(producto);
    } catch (error) {
        console.error("❌ ERROR EN PRODUCTO:", error);
        res.status(500).json({ error: error.message });
    }
};

exports.createProducto = async (req, res) => {
    try {
        const nuevo = new Producto(req.body);
        await nuevo.save();
        res.json(nuevo);
    } catch (error) {
        console.error("❌ ERROR EN PRODUCTO:", error);
        res.status(500).json({ error: error.message });
    }
};

exports.updateProducto = async (req, res) => {
    try {
        const actualizado = await Producto.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(actualizado);
    } catch (error) {
        console.error("❌ ERROR EN PRODUCTO:", error);
        res.status(500).json({ error: error.message });
    }
};

exports.deleteProducto = async (req, res) => {
    try {
        await Producto.findByIdAndDelete(req.params.id);
        res.json({ message: "Producto eliminado" });
    } catch (error) {
        console.error("❌ ERROR EN PRODUCTO:", error);
        res.status(500).json({ error: error.message });
    }
};
