
const mongoose = require('mongoose');

const parqueaderoSchema = new mongoose.Schema({
    id_parqueadero:{
        type:Number,
        requiere:true,
        unique:true
    }, 
    nombre:{
        type:String,
        require: true,
        trim:true
    },direccion: {
    type: String,
    required: true,
    trim: true
  },
  ciudad: {
    type: String,
    required: true,
    trim: true
  },
  capacidad_total: {
    type: Number,
    required: true,
    min: 1
  },
  estado: {
    type: Boolean,
    default: true
  }
}, {
    collection: 'parqueaderos',
    timestamps:true
});

module.exports = mongoose.model('Parqueadero', parqueaderoSchema);