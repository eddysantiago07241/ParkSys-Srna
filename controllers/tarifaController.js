const Tarifa = require('../models/Tarifa');

// Consultar tarifas (opcionalmente filtradas por id_parqueadero o id_tipo_vehiculo)
async function obtenerTarifas(req, res) {
  try {
    const filtro = {};
    if (req.query.id_parqueadero) {
      filtro.id_parqueadero = Number(req.query.id_parqueadero);
    }
    if (req.query.id_tipo_vehiculo) {
      filtro.id_tipo_vehiculo = Number(req.query.id_tipo_vehiculo);
    }

    const tarifas = await Tarifa.find(filtro);
    res.status(200).json(tarifas);
  } catch (error) {
    res.status(500).json({
      mensaje: 'Error al consultar tarifas',
      error: error.message
    });
  }
}

// Registrar una nueva tarifa (HU-01 / RF-01)
async function crearTarifa(req, res) {
  try {
    const nuevaTarifa = new Tarifa(req.body);
    const guardada = await nuevaTarifa.save();

    res.status(201).json({
      mensaje: 'Tarifa registrada correctamente',
      data: guardada
    });
  } catch (error) {
    res.status(400).json({
      mensaje: 'Error al crear tarifa',
      error: error.message
    });
  }
}

// Actualizar valores de una tarifa existente (HU-01 / RF-01)
async function actualizarTarifa(req, res) {
  try {
    const { id_tarifa } = req.params;

    const actualizada = await Tarifa.findOneAndUpdate(
      { id_tarifa: Number(id_tarifa) },
      req.body,
      { new: true, runValidators: true }
    );

    if (!actualizada) {
      return res.status(404).json({
        mensaje: 'Tarifa no encontrada'
      });
    }

    res.status(200).json({
      mensaje: 'Tarifa actualizada correctamente',
      data: actualizada
    });
  } catch (error) {
    res.status(400).json({
      mensaje: 'Error al actualizar tarifa',
      error: error.message
    });
  }
}

module.exports = {
  obtenerTarifas,
  crearTarifa,
  actualizarTarifa
};