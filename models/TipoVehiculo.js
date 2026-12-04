const mongoose = require('mongoose');

const tipoVehiculoSchema = new mongoose.Schema({
  id_tipo_vehiculo: {
    type: Number,
    required: true,
    unique: true
  },
  nombre: {
    type: String,
    required: true,
    trim: true
  }
}, {
  collection: 'tipos_vehiculo',
  timestamps: true
});

module.exports = mongoose.model('TipoVehiculo', tipoVehiculoSchema);