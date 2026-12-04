require('dotenv').config();
const mongoose = require('mongoose');

async function probarLecturaDirecta() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    const db = mongoose.connection.db;

    const colecciones = await db.listCollections().toArray();
    console.log('Colecciones en esta BD:', colecciones.map(c => c.name));

    const docs = await db.collection('ParkSys').find({}).toArray();
    console.log('Documentos en ParkSys:', docs);
  } catch (error) {
    console.error('Error:', error.message);
  } finally {
    await mongoose.connection.close();
  }
}

probarLecturaDirecta();