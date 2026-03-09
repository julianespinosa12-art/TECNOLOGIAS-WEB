const Proyecto = require('../models/proyecto');

// Obtener Proyectos con los detalles anidados de las otras tablas usando .populate()
const getProyectos = async (req, res) => {
    try {
        const proyectos = await Proyecto.find()
            .populate('cliente', 'nombre email')
            .populate('tipoProyecto', 'nombre')
            .populate('universidad', 'nombre direccion telefono')
            .populate('etapa', 'nombre');
            
        return res.json(proyectos);
    } catch (error) {
        console.error(error);
        return res.status(500).json({ msj: 'Error listando los proyectos' });
    }
};

// Crear un nuevo proyecto
const createProyecto = async (req, res) => {
    try {
        const data = req.body;
        
        const existeProyecto = await Proyecto.findOne({ numero: data.numero });
        if (existeProyecto) {
            return res.status(400).json({ msj: 'El número de proyecto ya está registrado' });
        }

        const proyecto = new Proyecto(data);
        await proyecto.save();
        return res.status(201).json(proyecto);
    } catch (error) {
        console.error(error);
        return res.status(500).json({ msj: 'Error creando el proyecto', detalle: error.message });
    }
};

// Actualizar proyecto existente
const updateProyecto = async (req, res) => {
    try {
        const id = req.params.id;
        const data = req.body;
        
        data.fechaActualizacion = new Date(); // Asegurar actualización de fecha

        const proyectoActualizado = await Proyecto.findByIdAndUpdate(id, data, { new: true, runValidators: true });
        return res.json(proyectoActualizado);
    } catch (error) {
        console.error(error);
        return res.status(500).json({ msj: 'Error actualizando el proyecto', detalle: error.message });
    }
};

module.exports = {
    getProyectos,
    createProyecto,
    updateProyecto
};
