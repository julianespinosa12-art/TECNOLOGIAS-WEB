// 1. Importar librerías que acabamos de instalar
const express = require('express');
const cors = require('cors');
require('dotenv').config(); // Cargar variables del .env

// 2. Importar la configuración de la BD
const { mongoConnect } = require('./config/database');

// 3. Inicializar la app de Express
const app = express();

// 4. Conectar a MongoDB
mongoConnect();

// 5. Middlewares (Configuraciones para procesar JSON y evitar bloqueos CORS en el navegador)
app.use(cors());
app.use(express.json());

// 6. Configurar Rutas de los Módulos
app.use('/api/universidades', require('./routes/universidad'));
app.use('/api/clientes', require('./routes/cliente'));
app.use('/api/tipos-proyecto', require('./routes/tipoProyecto'));
app.use('/api/etapas', require('./routes/etapa'));
app.use('/api/proyectos', require('./routes/proyecto'));

// 7. Levantar el puerto
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
    console.log(`🚀 Servidor ejecutándose en el puerto: ${PORT}`);
});
