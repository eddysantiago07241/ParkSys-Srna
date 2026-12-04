const mongoose = require('mongoose');
const conectarDB = require('./config/db');

async function probarEscrituraYActualizacion() {
  await conectarDB();

  try {
    const coleccion = mongoose.connection.db.collection('ParkSys');

    // 1 INSERTAR un documento de prueba
    const nuevoRegistro = {
      id_parqueadero: 2,
      nombre: 'Parqueadero Norte',
      direccion: 'Calle 15 # 4-30',
      ciudad: 'Ibagué',
      capacidad_total: 50,
      cupos_disponibles: 50,
      estado: true
    };

    const resultadoInsert = await coleccion.insertOne(nuevoRegistro);
    console.log('Documento insertado con ID:', resultadoInsert.insertedId);

    // 2 ACTUALIZAR  un campo
    const resultadoUpdate = await coleccion.updateOne(
      { id_parqueadero: 2 },
      { $set: { cupos_disponibles: 35 } }
    );
    console.log('Documentos modificados:', resultadoUpdate.modifiedCount);

    // 3. CONSULTAR (Read) para comprobar en consola
    const actualizado = await coleccion.findOne({ id_parqueadero: 2 });
    console.log('Registro actualizado:', actualizado);
  } catch (error) {
    console.error('Error en operación CRUD:', error.message);
  } finally {
    await mongoose.connection.close();
  }
}

probarEscrituraYActualizacion();