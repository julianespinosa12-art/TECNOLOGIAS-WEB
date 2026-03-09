const { Schema, model } = require('mongoose');

const ProyectoSchema = new Schema({
    numero: {
        type: String,
        required: [true, 'El número de proyecto es obligatorio'],
        unique: true // Asegura que sea un campo único según requerimiento
    },
    titulo: {
        type: String,
        required: [true, 'El título del proyecto es obligatorio']
    },
    fechaIniciacion: {
        type: Date,
        required: [true, 'La fecha de iniciación es obligatoria']
    },
    fechaEntrega: {
        type: Date,
        required: [true, 'La fecha de entrega es obligatoria']
    },
    valor: {
        type: Number,
        required: [true, 'El valor de la asesoría es obligatorio']
    },
    // Referencia al Módulo Cliente
    cliente: {
        type: Schema.Types.ObjectId,
        ref: 'Cliente',
        required: true
    },
    // Referencia al Módulo Tipo de Proyecto
    tipoProyecto: {
        type: Schema.Types.ObjectId,
        ref: 'TipoProyecto',
        required: true
    },
    // Referencia al Módulo Universidad
    universidad: {
        type: Schema.Types.ObjectId,
        ref: 'Universidad',
        required: true
    },
    // Referencia al Módulo Etapas
    etapa: {
        type: Schema.Types.ObjectId,
        ref: 'Etapa',
        required: true
    }
}, {
    timestamps: true // Crea automáticamente 'createdAt' y 'updatedAt'
});

module.exports = model('Proyecto', ProyectoSchema);
