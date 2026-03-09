const mongoose = require('mongoose');

const mongoConnect = async () => {
    try {
        // La URI la traemos desde el archivo .env para mayor seguridad
        const connection = await mongoose.connect(process.env.MONGODB_URI);
        console.log(`✅ Base de datos MongoDB Atlas conectada en: ${connection.connection.host}`);
    } catch (error) {
        console.error('❌ Error de conexión a la Base de Datos:');
        console.error(error.message);
        // Si hay error en la conexión, forzamos a detener la app para no tener un servidor fantasma
        process.exit(1);
    }
}

module.exports = {
    mongoConnect
};
