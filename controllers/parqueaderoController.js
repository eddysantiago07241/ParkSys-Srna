const Parqueadero = require('../models/Parqueadero');
const Disponibilidad = require('../models/Disponibilidad');
const Tarifa = require('../models/Tarifa');
const TipoVehiculo = require('../models/TipoVehiculo');

// Registrar un nuevo parqueadero (HU-01 / RF-01)
async function crearParqueadero(req, res) {
  try {
    const parqueadero = new Parqueadero(req.body);
    const guardado = await parqueadero.save();

    res.status(201).json({
      mensaje: 'Parqueadero registrado correctamente',
      data: guardado
    });
  } catch (error) {
    res.status(400).json({
      mensaje: 'Error al registrar parqueadero',
      error: error.message
    });
  }
}

// Editar información de un parqueadero existente (HU-01 / RF-01)
async function actualizarParqueadero(req, res) {
  try {
    const { id_parqueadero } = req.params;

    const actualizado = await Parqueadero.findOneAndUpdate(
      { id_parqueadero: Number(id_parqueadero) },
      req.body,
      { new: true, runValidators: true }
    );

    if (!actualizado) {
      return res.status(404).json({
        mensaje: 'Parqueadero no encontrado'
      });
    }

    res.status(200).json({
      mensaje: 'Parqueadero actualizado correctamente',
      data: actualizado
    });
  } catch (error) {
    res.status(400).json({
      mensaje: 'Error al actualizar parqueadero',
      error: error.message
    });
  }
}

// Consulta unificada con filtros para conductores / vista móvil (HU-03 / RF-03 / RF-04)
// Soporta query params: ?ciudad=Bogota&disponible=true&id_tipo_vehiculo=1&tipo=carro
async function consultarParqueaderos(req, res) {
  try {
    const { ciudad, disponible, id_tipo_vehiculo, tipo } = req.query;

    const filtroParqueadero = {};
    if (ciudad && ciudad.trim() !== '') {
      filtroParqueadero.ciudad = new RegExp(ciudad.trim(), 'i');
    }

    const [parqueaderos, disponibilidades, tarifas, tiposVehiculo] = await Promise.all([
      Parqueadero.find(filtroParqueadero).lean(),
      Disponibilidad.find().lean(),
      Tarifa.find().lean(),
      TipoVehiculo.find().lean()
    ]);

    // Si el usuario filtra por nombre de tipo (ej: "carro" o "moto"), buscamos su id_tipo_vehiculo
    let idTipoFiltrado = id_tipo_vehiculo ? Number(id_tipo_vehiculo) : null;
    if (!idTipoFiltrado && tipo && tipo.trim() !== '') {
      const encontrado = tiposVehiculo.find(
        t => t.nombre && t.nombre.toLowerCase().includes(tipo.trim().toLowerCase())
      );
      if (encontrado) {
        idTipoFiltrado = encontrado.id_tipo_vehiculo;
      }
    }

    let resultado = parqueaderos.map(p => {
      const disp = disponibilidades.find(d => d.id_parqueadero === p.id_parqueadero) || null;
      let tarifasParq = tarifas.filter(t => t.id_parqueadero === p.id_parqueadero);

      if (idTipoFiltrado) {
        tarifasParq = tarifasParq.filter(t => t.id_tipo_vehiculo === idTipoFiltrado);
      }

      const tarifasEnriquecidas = tarifasParq.map(t => {
        const tv = tiposVehiculo.find(item => item.id_tipo_vehiculo === t.id_tipo_vehiculo);
        return {
          ...t,
          tipo_vehiculo: tv ? tv.nombre : `Tipo #${t.id_tipo_vehiculo}`
        };
      });

      const cuposDisp = disp ? disp.cupos_disponibles : 0;
      const capTotal = disp ? disp.capacidad_total : (p.capacidad_total || 0);

      return {
        ...p,
        disponibilidad: {
          cupos_disponibles: cuposDisp,
          capacidad_total: capTotal,
          tiene_cupo: cuposDisp > 0,
          actualizacion_manual: disp ? disp.actualizacion_manual : false,
          ultima_actualizacion: disp ? disp.ultima_actualizacion : null
        },
        tarifas: tarifasEnriquecidas
      };
    });

    // Filtro por disponibilidad (?disponible=true)
    if (disponible === 'true') {
      resultado = resultado.filter(item => item.disponibilidad.cupos_disponibles > 0);
    }

    // Si se filtró por tipo de vehículo, solo mostramos parqueaderos que manejen esa tarifa/tipo
    if (idTipoFiltrado) {
      resultado = resultado.filter(item => item.tarifas.length > 0);
    }

    res.status(200).json(resultado);
  } catch (error) {
    res.status(500).json({
      mensaje: 'Error al consultar parqueaderos',
      error: error.message
    });
  }
}

module.exports = {
  crearParqueadero,
  actualizarParqueadero,
  consultarParqueaderos
};