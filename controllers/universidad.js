const Universidad = require('../models/universidad');

// Listar todas las universidades
const getUniversidades = async (req, res) => {
    try {
        const universidades = await Universidad.find();
        return res.json(universidades);
    } catch (error) {
        console.error(error);
        return res.status(500).json({ msj: 'Error listando universidades' });
    }
};

// Crear universidad
const createUniversidad = async (req, res) => {
    try {
        const data = req.body;
        const nuevaUniversidad = new Universidad(data);
        await nuevaUniversidad.save();
        return res.status(201).json(nuevaUniversidad);
    } catch (error) {
        console.error(error);
        return res.status(500).json({ msj: 'Error creando universidad' });
    }
};

// Actualizar universidad
const updateUniversidad = async (req, res) => {
    try {
        const id = req.params.id;
        const data = req.body;

        data.fechaActualizacion = new Date();
        const universidadActualizada = await Universidad.findByIdAndUpdate(id, data, { new: true });
        
        return res.json(universidadActualizada);
    } catch (error) {
        console.error(error);
        return res.status(500).json({ msj: 'Error actualizando universidad' });
    }
};

module.exports = {
    getUniversidades,
    createUniversidad,
    updateUniversidad
};
