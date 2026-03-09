const { Schema, model } = require('mongoose');

const UniversidadSchema = new Schema({
    nombre: {
        type: String,
        required: [true, 'El nombre de la universidad es obligatorio']
    },
    direccion: {
        type: String,
        required: [true, 'La dirección es obligatoria']
    },
    telefono: {
        type: String,
        required: [true, 'El teléfono es obligatorio']
    }
}, {
    timestamps: true // Crea automáticamente 'createdAt' y 'updatedAt'
});

module.exports = model('Universidad', UniversidadSchema);
