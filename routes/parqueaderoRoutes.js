const express = require('express');
const router = express.Router();
const {
  crearParqueadero,
  actualizarParqueadero,
  consultarParqueaderos
} = require('../controllers/parqueaderoController');

router.get('/', consultarParqueaderos);
router.post('/', crearParqueadero);
router.patch('/:id_parqueadero', actualizarParqueadero);

module.exports = router;