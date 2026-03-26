const { 
  validarStatusAbreviadoQuery, 
  validarRepositorioIdQuery, 
  validarProjetoIdQuery,
  validarStringQuery 
} = require('./validadoresCompartilhados');

/**
 * Validação para filtros de busca de logs
 */
const validarFiltrosLog = [
  ...validarStatusAbreviadoQuery('statusAbreviado'),
  ...validarRepositorioIdQuery('repositorioId'),
  ...validarProjetoIdQuery('projetoId')
];

/**
 * Validação para filtros de busca de status logs
 */
const validarFiltrosStatusLog = [
  ...validarStringQuery('status'),
  ...validarStatusAbreviadoQuery('statusAbreviado')
];

module.exports = {
  validarFiltrosLog,
  validarFiltrosStatusLog
};