const TipoProyecto = require('../models/tipoProyecto');

const getTipos = async (req, res) => {
    try {
        const tipos = await TipoProyecto.find();
        return res.json(tipos);
    } catch (error) {
        console.error(error);
        return res.status(500).json({ msj: 'Error listando los tipos de proyecto' });
    }
};

const createTipo = async (req, res) => {
    try {
        const { nombre } = req.body;
        // Validar si existe (El enum protege igual, pero es mejor prevenir)
        const tipoExiste = await TipoProyecto.findOne({ nombre });
        if (tipoExiste) {
            return res.status(400).json({ msj: `El tipo de proyecto ${nombre} ya existe` });
        }

        const nuevoTipo = new TipoProyecto({ nombre });
        await nuevoTipo.save();
        return res.status(201).json(nuevoTipo);
    } catch (error) {
        console.error(error);
        return res.status(500).json({ msj: 'Error creando tipo de proyecto', detalle: error.message });
    }
};

const updateTipo = async (req, res) => {
    try {
        const id = req.params.id;
        const { nombre } = req.body;
        
        const tipoActualizado = await TipoProyecto.findByIdAndUpdate(id, { nombre }, { new: true, runValidators: true });
        return res.json(tipoActualizado);
    } catch (error) {
        console.error(error);
        return res.status(500).json({ msj: 'Error actualizando tipo de proyecto', detalle: error.message });
    }
};

module.exports = {
    getTipos,
    createTipo,
    updateTipo
};
