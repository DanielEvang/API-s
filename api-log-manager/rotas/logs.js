const express = require('express');
const router = express.Router();

const { validarEntradaLog, validarId, handleValidationErrors } = require('../validacao');
const { logController } = require('../controladores');

// GET /api/obterLog - Buscar todos os logs
// Não precisa de validação específica
router.get('/obterLog', logController.obterLog);

// GET /api/obterLog/:id - Buscar log por ID
router.get('/obterLog/:id', [
  ...validarId,
  handleValidationErrors
], logController.obterLogPorId);

// POST /api/gravarLog - Criar novo log (objeto único ou array)
router.post('/gravarLog', [
  ...validarEntradaLog,
  handleValidationErrors
], logController.gravarLog);

module.exports = router;