const { validarIdPositivo, validarStatusParam } = require('./validadoresCompartilhados');

/**
 * Validação para ID numérico
 */
const validarId = validarIdPositivo('id');

/**
 * Validação para status abreviado
 */
const validarStatusAbreviado = validarStatusParam('statusAbreviado');

module.exports = {
  validarId,
  validarStatusAbreviado
};