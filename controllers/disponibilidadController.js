const Disponibilidad = require('../models/Disponibilidad');

async function obtenerDisponibilidades(req, res) {
    try{
        const filtro={};
        if(req.query.id_parqueadero){
            filtro.id_parqueadero = Number(req.query.id_parqueadero);
        }

        const registros = await Disponibilidad.find(filtro);
        res.status(200).json(registros);
    } catch(error){
        res.status(500).json({
            mensaje:'error al consultar la disponibilidad', 
            error: error.mensaje
        });
    }
}

async function crearDisponibilidad(req, res) {
  try {
    const nuevaDisponibilidad = new Disponibilidad(req.body);
    const guardada = await nuevaDisponibilidad.save();
    res.status(201).json({
      mensaje: 'Disponibilidad registrada correctamente',
      data: guardada
    });
  } catch (error) {
    res.status(400).json({
      mensaje: 'Error al crear disponibilidad',
      error: error.message
    });
  }
}

// Actualización manual de cupos disponibles
async function actualizarCuposManual(req, res) {
  try {
    const { id_parqueadero } = req.params;
    const { cupos_disponibles } = req.body;

    const disponibilidad = await Disponibilidad.findOne({
      id_parqueadero: Number(id_parqueadero)
    });

    if (!disponibilidad) {
      return res.status(404).json({
        mensaje: 'No se encontró disponibilidad para ese parqueadero'
      });
    }

    const nuevoCupo = Number(cupos_disponibles);
    if (
      Number.isNaN(nuevoCupo) ||
      nuevoCupo < 0 ||
      nuevoCupo > disponibilidad.capacidad_total
    ) {
      return res.status(400).json({
        mensaje: `El cupo debe estar entre 0 y ${disponibilidad.capacidad_total}`
      });
    }

    disponibilidad.cupos_disponibles = nuevoCupo;
    disponibilidad.actualizacion_manual = true;
    disponibilidad.ultima_actualizacion = new Date();

    const actualizada = await disponibilidad.save();

    res.status(200).json({
      mensaje: 'Cupos actualizados manualmente',
      data: actualizada
    });
  } catch (error) {
    res.status(500).json({
      mensaje: 'Error al actualizar cupos',
      error: error.message
    });
  }
}

module.exports = {
  obtenerDisponibilidades,
  crearDisponibilidad,
  actualizarCuposManual
};