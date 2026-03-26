const express = require('express');
const router = express.Router();

const { validarId, handleValidationErrors } = require('../validacao');
const { projetoController } = require('../controladores');

// GET /api/obterProjetos - Buscar todos os projetos
// Não precisa de validação específica
router.get('/obterProjetos', projetoController.obterProjetos);

// GET /api/obterProjetos/:id - Buscar projeto por ID
router.get('/obterProjetos/:id', [
  ...validarId,
  handleValidationErrors
], projetoController.obterProjetoPorId);

module.exports = router;