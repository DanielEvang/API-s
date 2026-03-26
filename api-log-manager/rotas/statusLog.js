const express = require('express');
const router = express.Router();

const { validarId, validarStatusAbreviado, handleValidationErrors } = require('../validacao');
const { statusLogController } = require('../controladores');

// GET /api/obterStatusLog - Buscar todos os status
// Não precisa de validação específica
router.get('/obterStatusLog', statusLogController.obterStatusLog);

// GET /api/obterStatusLog/:id - Buscar status por ID
router.get('/obterStatusLog/:id', [
  ...validarId,
  handleValidationErrors
], statusLogController.obterStatusLogPorId);

// GET /api/obterStatusLog/abreviado/:statusAbreviado - Buscar por abreviação
router.get('/obterStatusLog/abreviado/:statusAbreviado', [
  ...validarStatusAbreviado,
  handleValidationErrors
], statusLogController.obterStatusLogPorAbreviado);

// GET /api/statusValidos - Buscar apenas os status válidos para validação
router.get('/statusValidos', statusLogController.obterStatusValidos);

// GET /api/statusValidos/info - Obter informações detalhadas do StatusManager
router.get('/statusValidos/info', statusLogController.obterInfoStatusManager);

// POST /api/statusValidos/atualizar - Atualizar status válidos em memória
router.post('/statusValidos/atualizar', statusLogController.atualizarStatusValidos);

module.exports = router;