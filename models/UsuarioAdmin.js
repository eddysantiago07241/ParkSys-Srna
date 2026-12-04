const mongoose = require('mongoose');

const usuarioAdminSchema = new mongoose.Schema({
    id_usuario:{
       type: Number,
       required: true, 
        unique: true
    }, 
    nombre:{
        type:String, 
        required:true,
        trim:true
    }, 
    correo:{
        type:String, 
        required:true,
        trim:true
    }, 
    password:{
        type:String, 
        required:true,
        trim:true
    }
}, {
    collection:'UsuarioAdmin', 
    timestamps:true
});
module.exports = mongoose.model('UsuarioAdmin', usuarioAdminSchema);