const express = require('express');
const router = express.Router();

const { validarId, validarIdPositivo, handleValidationErrors } = require('../validacao');
const { repositorioController } = require('../controladores');

// GET /api/obterRepositorios - Buscar todos os repositórios
// Não precisa de validação específica
router.get('/obterRepositorios', repositorioController.obterRepositorios);

// GET /api/obterRepositorios/:id - Buscar repositório por ID
router.get('/obterRepositorios/:id', [
  ...validarId,
  handleValidationErrors
], repositorioController.obterRepositorioPorId);

// GET /api/obterRepositorios/projeto/:projetoId - Buscar repositórios por projeto
// CORREÇÃO: Adicionada validação que estava faltando
router.get('/obterRepositorios/projeto/:projetoId', [
  ...validarIdPositivo('projetoId'),
  handleValidationErrors
], repositorioController.obterRepositoriosPorProjeto);

module.exports = router;