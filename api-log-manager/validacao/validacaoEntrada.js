const { body } = require('express-validator');
const { getStatusValidos } = require('./validadoresCompartilhados');

/**
 * Validação corrigida para entrada de logs
 * Versão que evita falsos positivos e múltiplas mensagens
 */

/**
 * Validação principal para entrada de logs
 * Funciona tanto para objetos únicos quanto arrays
 */
const validarEntradaLog = [
  // Validação inicial do tipo de corpo
  body().custom((value) => {
    if (!Array.isArray(value) && (typeof value !== 'object' || value === null)) {
      throw new Error('O corpo da requisição deve ser um objeto ou array de objetos');
    }
    if (Array.isArray(value) && value.length === 0) {
      throw new Error('Array não pode estar vazio');
    }
    return true;
  }),
  
  // Para arrays - usar wildcards
  body('*.statusAbreviado')
    .if(body().isArray())
    .notEmpty()
    .withMessage('Status abreviado é obrigatório')
    .trim()
    .custom(async (value) => {
      const statusValidos = await getStatusValidos();
      if (statusValidos.length === 0) {
        throw new Error('Status não localizados no banco de dados');
      }
      if (!statusValidos.includes(value)) {
        throw new Error(`Status deve ser um dos valores: ${statusValidos.join(', ')}`);
      }
      return true;
    }),
    
  body('*.matricula')
    .if(body().isArray())
    .optional({ nullable: true, checkFalsy: true })
    .trim()
    .default('N/F'),
    
  body('*.competencia')
    .if(body().isArray())
    .optional({ nullable: true, checkFalsy: true })
    .trim()
    .default('N/F'),
    
  body('*.arquivo')
    .if(body().isArray())
    .optional({ nullable: true, checkFalsy: true })
    .trim()
    .default('N/F'),
    
  body('*.funcao')
    .if(body().isArray())
    .optional({ nullable: true, checkFalsy: true })
    .trim()
    .default('N/F'),
    
  body('*.mensagem')
    .if(body().isArray())
    .optional({ nullable: true, checkFalsy: true })
    .trim()
    .default('N/F'),
    
  body('*.linha')
    .if(body().isArray())
    .optional({ nullable: true, checkFalsy: true })
    .default(0)
    .isNumeric()
    .withMessage('Linha deve ser um número')
    .toInt(),
    
  body('*.repositorioId')
    .if(body().isArray())
    .optional({ nullable: true, checkFalsy: true })
    .default(1)
    .isInt({ min: 1 })
    .withMessage('ID do repositório deve ser um número inteiro positivo')
    .toInt(),
    
  // Para objetos únicos - sem wildcards
  body('statusAbreviado')
    .if((value, { req }) => !Array.isArray(req.body))
    .notEmpty()
    .withMessage('Status abreviado é obrigatório')
    .trim()
    .custom(async (value) => {
      const statusValidos = await getStatusValidos();
      if (statusValidos.length === 0) {
        throw new Error('Status não localizados no banco de dados');
      }
      if (!statusValidos.includes(value)) {
        throw new Error(`Status deve ser um dos valores: ${statusValidos.join(', ')}`);
      }
      return true;
    }),
    
  body('matricula')
    .if((value, { req }) => !Array.isArray(req.body))
    .optional({ nullable: true, checkFalsy: true })
    .trim()
    .default('N/F'),
    
  body('competencia')
    .if((value, { req }) => !Array.isArray(req.body))
    .optional({ nullable: true, checkFalsy: true })
    .trim()
    .default('N/F'),
    
  body('arquivo')
    .if((value, { req }) => !Array.isArray(req.body))
    .optional({ nullable: true, checkFalsy: true })
    .trim()
    .default('N/F'),
    
  body('funcao')
    .if((value, { req }) => !Array.isArray(req.body))
    .optional({ nullable: true, checkFalsy: true })
    .trim()
    .default('N/F'),
    
  body('mensagem')
    .if((value, { req }) => !Array.isArray(req.body))
    .optional({ nullable: true, checkFalsy: true })
    .trim()
    .default('N/F'),
    
  body('linha')
    .if((value, { req }) => !Array.isArray(req.body))
    .optional({ nullable: true, checkFalsy: true })
    .default(0)
    .isNumeric()
    .withMessage('Linha deve ser um número')
    .toInt(),
    
  body('repositorioId')
    .if((value, { req }) => !Array.isArray(req.body))
    .optional({ nullable: true, checkFalsy: true })
    .default(1)
    .isInt({ min: 1 })
    .withMessage('ID do repositório deve ser um número inteiro positivo')
    .toInt()
];

module.exports = {
  validarEntradaLog,
  getStatusValidos
};
