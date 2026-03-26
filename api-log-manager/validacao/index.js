/**
 * Arquivo de índice para validações
 * Centraliza todas as exportações de validação
 */

const { validarEntradaLog } = require('./validacaoEntrada');
const { validarQueryEspecifica } = require('./validacaoQuery');
const { validarId, validarStatusAbreviado } = require('./validacaoParam');
const { validarFiltrosLog, validarFiltrosStatusLog } = require('./validacaoFiltros');
const criarMiddlewareErro = require('./validacaoPayload');
const handleValidationErrors = require('./handleValidationErrors');

// Importar também os validadores compartilhados para uso direto
const validadoresCompartilhados = require('./validadoresCompartilhados');

module.exports = {
  // Validações de entrada
  validarEntradaLog,
  
  // Validações de query
  validarQueryEspecifica,
  
  // Validações de parâmetros
  validarId,
  validarStatusAbreviado,
  
  // Validações de filtros
  validarFiltrosLog,
  validarFiltrosStatusLog,
  
  // Middlewares
  criarMiddlewareErro,
  handleValidationErrors,
  
  // Validadores compartilhados
  ...validadoresCompartilhados
};