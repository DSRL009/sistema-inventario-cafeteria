const Categoria = require('../models/categoria');

exports.getCategorias = async (req, res) => {
    try {
        const categorias = await Categoria.find();
        res.json(categorias);
    } catch (error) {
        console.error("❌ ERROR EN CATEGORIA:", error);
        res.status(500).json({ error: error.message });
    }
};

exports.getCategoriaById = async (req, res) => {
    try {
        const categoria = await Categoria.findById(req.params.id);
        res.json(categoria);
    } catch (error) {
        console.error("❌ ERROR EN CATEGORIA:", error);
        res.status(500).json({ error: error.message });
    }
};

exports.createCategoria = async (req, res) => {
    try {
        const nueva = new Categoria(req.body);
        await nueva.save();
        res.json(nueva);
    } catch (error) {
        console.error("❌ ERROR EN CATEGORIA:", error);
        res.status(500).json({ error: error.message });
    }
};

exports.updateCategoria = async (req, res) => {
    try {
        const actualizada = await Categoria.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );
        res.json(actualizada);
    } catch (error) {
        console.error("❌ ERROR EN CATEGORIA:", error);
        res.status(500).json({ error: error.message });
    }
};

exports.deleteCategoria = async (req, res) => {
    try {
        await Categoria.findByIdAndDelete(req.params.id);
        res.json({ message: "Categoría eliminada" });
    } catch (error) {
        console.error("❌ ERROR EN CATEGORIA:", error);
        res.status(500).json({ error: error.message });
    }
};
