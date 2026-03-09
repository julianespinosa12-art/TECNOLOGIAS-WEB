const { Schema, model } = require('mongoose');

const ClienteSchema = new Schema({
    nombre: {
        type: String,
        required: [true, 'El nombre es obligatorio']
    },
    email: {
        type: String,
        required: [true, 'El email es obligatorio'],
        unique: true
    }
}, {
    timestamps: true // Crea automáticamente 'createdAt' y 'updatedAt'
});

module.exports = model('Cliente', ClienteSchema);
