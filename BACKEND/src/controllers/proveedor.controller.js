const Proveedor = require('../models/proveedor');

exports.getProveedores = async (req, res) => {
    try {
        const proveedores = await Proveedor.find();
        res.json(proveedores);
    } catch (error) {
        console.error("❌ ERROR EN PROVEEDOR:", error);
        res.status(500).json({ error: error.message });
    }
};

exports.getProveedor = async (req, res) => {
    try {
        const proveedor = await Proveedor.findById(req.params.id);
        res.json(proveedor);
    } catch (error) {
        console.error("❌ ERROR EN PROVEEDOR:", error);
        res.status(500).json({ error: error.message });
    }
};

exports.createProveedor = async (req, res) => {
    try {
        const nuevo = new Proveedor(req.body);
        await nuevo.save();
        res.json(nuevo);
    } catch (error) {
        console.error("❌ ERROR EN PROVEEDOR:", error);
        res.status(500).json({ error: error.message });
    }
};

exports.updateProveedor = async (req, res) => {
    try {
        const actualizado = await Proveedor.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(actualizado);
    } catch (error) {
        console.error("❌ ERROR EN PROVEEDOR:", error);
        res.status(500).json({ error: error.message });
    }
};

exports.deleteProveedor = async (req, res) => {
    try {
        await Proveedor.findByIdAndDelete(req.params.id);
        res.json({ message: "Proveedor eliminado" });
    } catch (error) {
        console.error("❌ ERROR EN PROVEEDOR:", error);
        res.status(500).json({ error: error.message });
    }
};
