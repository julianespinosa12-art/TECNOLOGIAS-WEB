const express = require('express');
const cors = require('cors');
require('dotenv').config();

const { mongoConnect } = require('./config/database');
const Proyecto = require('./models/proyecto');

// También necesitamos cargar los esquemas de las referencias para que populate() funcione
require('./models/cliente');
require('./models/tipoProyecto');
require('./models/universidad');
require('./models/etapa');

const app = express();

mongoConnect();

app.use(cors());
app.use(express.json());

// Única ruta expuesta: GET /api/proyectos
// Se maneja aquí mismo para un microservicio liviano
app.get('/api/proyectos', async (req, res) => {
    try {
        const proyectos = await Proyecto.find()
            .populate('cliente', 'nombre email')
            .populate('tipoProyecto', 'nombre')
            .populate('universidad', 'nombre direccion telefono')
            .populate('etapa', 'nombre');
            
        return res.json(proyectos);
    } catch (error) {
        console.error("Error listando proyectos:", error);
        return res.status(500).json({ msj: 'Error listando los proyectos' });
    }
});

const PORT = 4001; // Usamos un puerto diferente al monolito
app.listen(PORT, () => {
    console.log(`🔍 Microservicio de Consulta ejecutándose en el puerto: ${PORT}`);
});
