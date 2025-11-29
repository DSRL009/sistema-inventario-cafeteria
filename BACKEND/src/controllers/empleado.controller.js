const Empleado = require('../models/empleado');

exports.getEmpleados = async (req, res) => {
    try {
        const empleados = await Empleado.find();
        res.json(empleados);
    } catch (error) {
        console.error("❌ ERROR EN EMPLEADO:", error);
        res.status(500).json({ error: error.message });
    }
};

exports.getEmpleado = async (req, res) => {
    try {
        const empleado = await Empleado.findById(req.params.id);
        res.json(empleado);
    } catch (error) {
        console.error("❌ ERROR EN EMPLEADO:", error);
        res.status(500).json({ error: error.message });
    }
};

exports.createEmpleado = async (req, res) => {
    try {
        const nuevo = new Empleado(req.body);
        await nuevo.save();
        res.json(nuevo);
    } catch (error) {
        console.error("❌ ERROR EN EMPLEADO:", error);
        res.status(500).json({ error: error.message });
    }
};

exports.updateEmpleado = async (req, res) => {
    try {
        const actualizado = await Empleado.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(actualizado);
    } catch (error) {
        console.error("❌ ERROR EN EMPLEADO:", error);
        res.status(500).json({ error: error.message });
    }
};

exports.deleteEmpleado = async (req, res) => {
    try {
        await Empleado.findByIdAndDelete(req.params.id);
        res.json({ message: "Empleado eliminado" });
    } catch (error) {
        console.error("❌ ERROR EN EMPLEADO:", error);
        res.status(500).json({ error: error.message });
    }
};
