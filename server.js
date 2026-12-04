require('dotenv').config();
const path = require('path');
const express = require('express');
const conectarDB = require('./config/db');

const disponibilidadRoutes = require('./routes/disponibilidadRoutes');
const parqueaderoRoutes = require('./routes/parqueaderoRoutes');
const tarifaRoutes = require('./routes/tarifaRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/api/disponibilidad', disponibilidadRoutes);
app.use('/api/parqueaderos', parqueaderoRoutes);
app.use('/api/tarifas', tarifaRoutes);

async function iniciarServidor() {
  await conectarDB();
  app.listen(PORT, () => {
    console.log(`Servidor ParkSys corriendo en http://localhost:${PORT}`);
  });
}

iniciarServidor();