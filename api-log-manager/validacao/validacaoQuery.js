const { validarStatusQuery, validarProjetoIdQuery, validarRepositorioIdQuery } = require('./validadoresCompartilhados');

/**
 * Validação para parâmetros de query específicos
 */
const validarQueryEspecifica = [
  ...validarStatusQuery('status'),
  ...validarProjetoIdQuery('projetoId'),
  ...validarRepositorioIdQuery('repositorioId')
];

module.exports = {
  validarQueryEspecifica
};