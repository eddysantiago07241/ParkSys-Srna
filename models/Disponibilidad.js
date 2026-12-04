const mongoose = require('mongoose');

const disponibilidadSchema = new mongoose.Schema({
  id_disponibilidad: {
    type: Number,
    required: true,
    unique: true
  },
  id_parqueadero: {
    type: Number,
    required: true,
    index: true
  },
  capacidad_total: {
    type: Number,
    required: true,
    min: 1
  },
  cupos_disponibles: {
    type: Number,
    required: true,
    min: 0,
    validate: {
      validator: function (valor) {
        return valor <= this.capacidad_total;
      },
      message: 'Los cupos disponibles no pueden superar la capacidad total'
    }
  },
  actualizacion_manual: {
    type: Boolean,
    default: true
  },
  ultima_actualizacion: {
    type: Date,
    default: Date.now
  }
}, {
  collection: 'disponibilidades',
  timestamps: true
});

module.exports = mongoose.model('Disponibilidad', disponibilidadSchema);