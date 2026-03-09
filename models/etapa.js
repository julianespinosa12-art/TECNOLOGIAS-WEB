const { Schema, model } = require('mongoose');

const EtapaSchema = new Schema({
    nombre: {
        type: String,
        required: [true, 'El nombre es obligatorio'],
        enum: ['anteproyecto', 'entrega parcial 1', 'entrega parcial 2', 'entrega final']
    }
}, {
    timestamps: true // Crea automáticamente 'createdAt' y 'updatedAt'
});

module.exports = model('Etapa', EtapaSchema);
