const Cliente = require('../models/cliente');

const getClientes = async (req, res) => {
    try {
        const clientes = await Cliente.find();
        return res.json(clientes);
    } catch (error) {
        console.error(error);
        return res.status(500).json({ msj: 'Error listando clientes' });
    }
};

const createCliente = async (req, res) => {
    try {
        const { nombre, email } = req.body;
        
        // Validación: Email no repetido
        const clienteExiste = await Cliente.findOne({ email });
        if (clienteExiste) {
            return res.status(400).json({ msj: 'El email ya está uso' });
        }

        const nuevoCliente = new Cliente({ nombre, email });
        await nuevoCliente.save();
        return res.status(201).json(nuevoCliente);
    } catch (error) {
        console.error(error);
        return res.status(500).json({ msj: 'Error creando cliente' });
    }
};

const updateCliente = async (req, res) => {
    try {
        const id = req.params.id;
        const data = req.body;
        
        const clienteActualizado = await Cliente.findByIdAndUpdate(id, data, { new: true });
        return res.json(clienteActualizado);
    } catch (error) {
        console.error(error);
        return res.status(500).json({ msj: 'Error actualizando cliente' });
    }
};

module.exports = {
    getClientes,
    createCliente,
    updateCliente
};
