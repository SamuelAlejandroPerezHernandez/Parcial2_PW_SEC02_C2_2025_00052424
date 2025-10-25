const express = require('express');
const router = express.Router();
const cuentasController = require('../handler/cuentas.controladores');

router.get('/', cuentasController.getCuentaByQuery);

router.get('/:id', cuentasController.getCuentaById);

router.get('/balance', cuentasController.getCuentasBalance);

module.exports = router;