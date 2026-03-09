const { Schema, model } = require('mongoose');

const TipoProyectoSchema = new Schema({
    nombre: {
        type: String,
        required: [true, 'El nombre es obligatorio'],
        enum: ['ensayo', 'artículo', 'monografía', 'trabajo final de pregrado', 'trabajo final de especialización']
    }
}, {
    timestamps: true // Crea automáticamente 'createdAt' y 'updatedAt'
});

module.exports = model('TipoProyecto', TipoProyectoSchema);
