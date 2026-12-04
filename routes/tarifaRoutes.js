const express = require('express');
const router = express.Router();
const {
  obtenerTarifas,
  crearTarifa,
  actualizarTarifa
} = require('../controllers/tarifaController');

router.get('/', obtenerTarifas);
router.post('/', crearTarifa);
router.patch('/:id_tarifa', actualizarTarifa);

module.exports = router;