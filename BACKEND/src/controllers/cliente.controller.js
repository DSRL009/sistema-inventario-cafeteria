const Cliente = require('../models/cliente');

exports.getClientes = async (req, res) => {
    try {
        const clientes = await Cliente.find();
        res.json(clientes);
    } catch (error) {
        console.error("❌ ERROR EN CLIENTE:", error);
        res.status(500).json({ error: error.message });
    }
};

exports.getClienteById = async (req, res) => {
    try {
        const cliente = await Cliente.findById(req.params.id);
        res.json(cliente);
    } catch (error) {
        console.error("❌ ERROR EN CLIENTE:", error);
        res.status(500).json({ error: error.message });
    }
};

exports.createCliente = async (req, res) => {
    try {
        const nuevo = new Cliente(req.body);
        await nuevo.save();
        res.json(nuevo);
    } catch (error) {
        console.error("❌ ERROR EN CLIENTE:", error);
        res.status(500).json({ error: error.message });
    }
};

exports.updateCliente = async (req, res) => {
    try {
        const actualizado = await Cliente.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(actualizado);
    } catch (error) {
        console.error("❌ ERROR EN CLIENTE:", error);
        res.status(500).json({ error: error.message });
    }
};

exports.deleteCliente = async (req, res) => {
    try {
        await Cliente.findByIdAndDelete(req.params.id);
        res.json({ message: "Cliente eliminado" });
    } catch (error) {
        console.error("❌ ERROR EN CLIENTE:", error);
        res.status(500).json({ error: error.message });
    }
};
