const express = require('express');
const router = express.Router();
const {
  obtenerDisponibilidades,
  crearDisponibilidad,
  actualizarCuposManual
} = require('../controllers/disponibilidadController');

router.get('/', obtenerDisponibilidades);
router.post('/', crearDisponibilidad);
router.patch('/:id_parqueadero/cupos', actualizarCuposManual);

module.exports = router;