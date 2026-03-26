const { param, query } = require('express-validator');
const statusManager = require('./statusManager');

/**
 * Função para obter status válidos dinamicamente
 * Sempre busca diretamente no banco de dados via StatusManager
 */
const getStatusValidos = async () => {
  return await statusManager.getStatusValidos();
};

/**
 * Validador para ID numérico positivo
 */
const validarIdPositivo = (campo = 'id') => [
  param(campo)
    .notEmpty()
    .withMessage(`${campo} é obrigatório`)
    .isInt({ min: 1 })
    .withMessage(`${campo} deve ser um número inteiro positivo`)
    .toInt()
];

/**
 * Validador para status abreviado em parâmetros
 */
const validarStatusParam = (campo = 'statusAbreviado') => [
  param(campo)
    .notEmpty()
    .withMessage('Status é obrigatório')
    .isLength({ min: 1, max: 1 })
    .withMessage('Status deve ter exatamente 1 caractere')
    .custom(async (value) => {
      const statusValidos = await getStatusValidos();
      if (statusValidos.length === 0) {
        throw new Error('Status não localizados no banco de dados. Verifique a conexão e tente novamente.');
      }
      if (!statusValidos.includes(value)) {
        throw new Error(`Status deve ser um dos valores: ${statusValidos.join(', ')}`);
      }
      return true;
    })
];

/**
 * Validadores de query reutilizáveis
 */

/**
 * Validador para status em query parameters
 */
const validarStatusQuery = (campo = 'status') => [
  query(campo)
    .optional()
    .custom(async (value) => {
      if (value) {
        const statusValidos = await getStatusValidos();
        if (statusValidos.length === 0) {
          throw new Error('Status não localizados no banco de dados. Verifique a conexão e tente novamente.');
        }
        if (!statusValidos.includes(value)) {
          throw new Error(`${campo} deve ser um dos valores: ${statusValidos.join(', ')}`);
        }
      }
      return true;
    })
];

/**
 * Validador para statusAbreviado em query parameters
 */
const validarStatusAbreviadoQuery = (campo = 'statusAbreviado') => [
  query(campo)
    .optional()
    .custom(async (value) => {
      if (value) {
        const statusValidos = await getStatusValidos();
        if (statusValidos.length === 0) {
          throw new Error('Status não localizados no banco de dados. Verifique a conexão e tente novamente.');
        }
        if (!statusValidos.includes(value)) {
          throw new Error(`${campo} deve ser um dos valores: ${statusValidos.join(', ')}`);
        }
      }
      return true;
    })
];

/**
 * Validador para ID de projeto em query
 */
const validarProjetoIdQuery = (campo = 'projetoId') => [
  query(campo)
    .optional()
    .isInt({ min: 1 })
    .withMessage(`${campo} deve ser um número inteiro positivo`)
    .toInt()
];

/**
 * Validador para ID de repositório em query
 */
const validarRepositorioIdQuery = (campo = 'repositorioId') => [
  query(campo)
    .optional()
    .isInt({ min: 1 })
    .withMessage(`${campo} deve ser um número inteiro positivo`)
    .toInt()
];

/**
 * Validador para string simples em query
 */
const validarStringQuery = (campo) => [
  query(campo)
    .optional()
    .isString()
    .withMessage(`${campo} deve ser uma string`)
    .trim()
];

module.exports = {
  //STATUS_VALIDOS,
  getStatusValidos,
  statusManager,
  validarIdPositivo,
  validarStatusParam,
  validarStatusQuery,
  validarStatusAbreviadoQuery,
  validarProjetoIdQuery,
  validarRepositorioIdQuery,
  validarStringQuery
};
