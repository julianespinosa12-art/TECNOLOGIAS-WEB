const Etapa = require('../models/etapa');

const getEtapas = async (req, res) => {
    try {
        const etapas = await Etapa.find();
        return res.json(etapas);
    } catch (error) {
        console.error(error);
        return res.status(500).json({ msj: 'Error listando etapas' });
    }
};

const createEtapa = async (req, res) => {
    try {
        const { nombre } = req.body;
        
        const etapaExiste = await Etapa.findOne({ nombre });
        if (etapaExiste) {
            return res.status(400).json({ msj: `La etapa ${nombre} ya existe` });
        }

        const nuevaEtapa = new Etapa({ nombre });
        await nuevaEtapa.save();
        return res.status(201).json(nuevaEtapa);
    } catch (error) {
        console.error(error);
        return res.status(500).json({ msj: 'Error creando etapa', detalle: error.message });
    }
};

const updateEtapa = async (req, res) => {
    try {
        const id = req.params.id;
        const { nombre } = req.body;
        
        const etapaActualizada = await Etapa.findByIdAndUpdate(id, { nombre }, { new: true, runValidators: true });
        return res.json(etapaActualizada);
    } catch (error) {
        console.error(error);
        return res.status(500).json({ msj: 'Error actualizando etapa', detalle: error.message });
    }
};

module.exports = {
    getEtapas,
    createEtapa,
    updateEtapa
};
