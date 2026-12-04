const mongoose = require('mongoose');

const tarifaSchema = new mongoose.Schema({
    id_tarifa:{
        type:Number, 
        required:true,
        unique:true
    }, 
    id_parqueadero:{
        type:Number,
        required: true,
        index:true
    }, 
    id_tipo_vehiculo:{
        type:Number, 
        required:true,
        index:true
    }, 
    valorHora:{
        type:Number, 
        required:true, 
        min:0
    }, 
    valorFraccion:{
        type:Number,
        required:true,
        min:0
    }
}, {
    collection:'tarifa' , 
    timestamps:true
});

module.exports = mongoose.model('Tarifa', tarifaSchema);