const base = require('../repositorio/database');
const { DatabaseError, NotFoundError, BusinessError, handleDatabaseError } = require('../utils/erros');

// Métodos usando a função do repository
exports.buscarLog = async function () {
  try {
    // Query principal sem paginação
    const query = `
      SELECT e.id, e.matricula, e.competencia, e.arquivo, e.funcao, e.linha, e.mensagem, e.data,
             s.statusAbreviado, s.status, r.nome as repositorio, p.nome as projeto
      FROM ENTRADAS_FATURAMENTO e
      JOIN STATUS_LOG s ON e.statusAbreviado_fk = s.statusAbreviado
      JOIN REPOSITORIOS r ON e.repositorioId_fk = r.id
      JOIN PROJETOS p ON r.projetosId_fk = p.id
      ORDER BY e.data DESC
    `;
    
    const result = await base.executeQuery(query);
    return result.recordset;
  } catch (error) {
    handleDatabaseError(error, 'buscar log');
  }
};

exports.buscarLogId = async function (id) {
  try {
    const query = `
      SELECT e.id, e.matricula, e.competencia, e.arquivo, e.funcao, e.linha, e.mensagem, e.data,
             s.statusAbreviado, s.status, r.nome as repositorio, p.nome as projeto
      FROM ENTRADAS_FATURAMENTO e
      JOIN STATUS_LOG s ON e.statusAbreviado_fk = s.statusAbreviado
      JOIN REPOSITORIOS r ON e.repositorioId_fk = r.id
      JOIN PROJETOS p ON r.projetosId_fk = p.id
      WHERE e.id = @param1
    `;
    
    const result = await base.executeQuery(query, [id]);
    
    if (result.recordset.length === 0) {
      throw new NotFoundError('Log', id);
    }
    
    return result.recordset[0];
  } catch (error) {
    if (error instanceof NotFoundError) {
      throw error;
    }
    handleDatabaseError(error, `buscar log por ID ${id}`);
  }
};

exports.criarLogEmLote = async function (log) {
  try {
    // Aceitar objeto único ou array (validação já feita pelo express-validator)
    if (log == null) {
      throw new BusinessError('Entradas não podem ser nulas ou indefinidas');
    }
    const listaEntradas = Array.isArray(log) ? log : [log];

    if (listaEntradas.length === 0) {
      throw new BusinessError('Array de entradas não pode estar vazio');
    }

    // Preparar dados para inserção (validação já feita pelo express-validator)
    const entradasValidadas = [];
    for (let i = 0; i < listaEntradas.length; i++) {
      const entrada = listaEntradas[i];
      
      // Os dados já vêm validados e sanitizados pelo express-validator
      const entradaValidada = {
        statusAbreviado: entrada.statusAbreviado || 'P',
        repositorioId: entrada.repositorioId || 1,
        matricula: entrada.matricula || 'N/F',
        competencia: entrada.competencia || 'N/F',
        arquivo: entrada.arquivo || 'N/F',
        funcao: entrada.funcao || 'N/F',
        linha: entrada.linha || '0',
        mensagem: entrada.mensagem || 'N/F',
        data: new Date().toLocaleString('pt-BR')
      };

      entradasValidadas.push(entradaValidada);
    }

    // Query de inserção em lote usando UNION ALL
    const unionQueries = entradasValidadas.map((entrada, index) => {
      const startParam = index * 9 + 1;
      return `
        SELECT @param${startParam} as statusAbreviado_fk, 
               @param${startParam + 1} as repositorioId_fk, 
               @param${startParam + 2} as matricula, 
               @param${startParam + 3} as competencia, 
               @param${startParam + 4} as arquivo, 
               @param${startParam + 5} as funcao, 
               @param${startParam + 6} as linha, 
               @param${startParam + 7} as mensagem, 
               @param${startParam + 8} as data
      `;
    }).join(' UNION ALL ');

    const insertQuery = `
      INSERT INTO ENTRADAS_FATURAMENTO 
      (statusAbreviado_fk, repositorioId_fk, matricula, competencia, arquivo, funcao, linha, mensagem, data)
      ${unionQueries}
    `;
    
    // Preparar parâmetros para a query em lote
    const insertParams = [];
    entradasValidadas.forEach((entrada) => {
      insertParams.push(
        entrada.statusAbreviado,
        entrada.repositorioId,
        entrada.matricula,
        entrada.competencia,
        entrada.arquivo,
        entrada.funcao,
        entrada.linha,
        entrada.mensagem,
        entrada.data
      );
    });

    // Executar inserção em lote
    const insertResult = await base.executeQuery(insertQuery, insertParams);
    
    return {
      success: true,
      message: `${entradasValidadas.length} logs criados com sucesso`,
      totalProcessados: entradasValidadas.length,
      sucessos: entradasValidadas.length,
      erros: 0
    };
  } catch (error) {
    if (error instanceof BusinessError) {
      throw error;
    }
    handleDatabaseError(error, 'criar logs em lote');
  }
};

// Métodos para STATUS_LOG
exports.buscarStatusLog = async function () {
  try {
    const query = `
      SELECT id, statusAbreviado, status
      FROM STATUS_LOG
      ORDER BY id ASC
    `;
    
    const result = await base.executeQuery(query);
    return result.recordset;
  } catch (error) {
    handleDatabaseError(error, 'buscar status log');
  }
};

exports.buscarStatusLogId = async function (id) {
  try {
    const query = `
      SELECT id, statusAbreviado, status
      FROM STATUS_LOG
      WHERE id = @param1
    `;
    
    const result = await base.executeQuery(query, [id]);
    
    if (result.recordset.length === 0) {
      throw new NotFoundError('Status Log', id);
    }
    
    return result.recordset[0];
  } catch (error) {
    if (error instanceof NotFoundError) {
      throw error;
    }
    handleDatabaseError(error, `buscar status log por ID ${id}`);
  }
};

exports.buscarStatusLogPorAbreviado = async function (statusAbreviado) {
  try {
    const query = `
      SELECT id, statusAbreviado, status
      FROM STATUS_LOG
      WHERE statusAbreviado = @param1
    `;
    
    const result = await base.executeQuery(query, [statusAbreviado]);
    
    if (result.recordset.length === 0) {
      throw new NotFoundError('Status Log', `abreviação ${statusAbreviado}`);
    }
    
    return result.recordset[0];
  } catch (error) {
    if (error instanceof NotFoundError) {
      throw error;
    }
    handleDatabaseError(error, `buscar status log por abreviação ${statusAbreviado}`);
  }
};

/**
 * Buscar apenas os status válidos (statusAbreviado) para validação
 * Retorna array simples de strings para uso em validações
 */
exports.buscarStatusValidos = async function () {
  try {
    const query = `
      SELECT statusAbreviado
      FROM STATUS_LOG
      WHERE statusAbreviado IS NOT NULL
      ORDER BY statusAbreviado ASC
    `;
    
    const result = await base.executeQuery(query);
    
    // Retorna array simples de strings
    return result.recordset.map(row => row.statusAbreviado);
  } catch (error) {
    handleDatabaseError(error, 'buscar status válidos');
  }
};

// Métodos para PROJETOS
exports.buscarProjetos = async function () {
  try {
    const query = `
      SELECT id, nome
      FROM PROJETOS
      ORDER BY id ASC
    `;
    
    const result = await base.executeQuery(query);
    return result.recordset;
  } catch (error) {
    handleDatabaseError(error, 'buscar projetos');
  }
};

exports.buscarProjetoId = async function (id) {
  try {
    const query = `
      SELECT id, nome
      FROM PROJETOS
      WHERE id = @param1
    `;
    
    const result = await base.executeQuery(query, [id]);
    
    if (result.recordset.length === 0) {
      throw new NotFoundError('Projeto', id);
    }
    
    return result.recordset[0];
  } catch (error) {
    if (error instanceof NotFoundError) {
      throw error;
    }
    handleDatabaseError(error, `buscar projeto por ID ${id}`);
  }
};

// Métodos para REPOSITORIOS
exports.buscarRepositorios = async function () {
  try {
    const query = `
      SELECT r.id, r.nome, p.nome as projeto
      FROM REPOSITORIOS r
      JOIN PROJETOS p ON r.projetosId_fk = p.id
      ORDER BY r.id ASC
    `;
    
    const result = await base.executeQuery(query);
    return result.recordset;
  } catch (error) {
    handleDatabaseError(error, 'buscar repositórios');
  }
};

exports.buscarRepositorioId = async function (id) {
  try {
    const query = `
      SELECT r.id, r.nome, p.nome as projeto
      FROM REPOSITORIOS r
      JOIN PROJETOS p ON r.projetosId_fk = p.id
      WHERE r.id = @param1
    `;
    
    const result = await base.executeQuery(query, [id]);
    
    if (result.recordset.length === 0) {
      throw new NotFoundError('Repositório', id);
    }
    
    return result.recordset[0];
  } catch (error) {
    if (error instanceof NotFoundError) {
      throw error;
    }
    handleDatabaseError(error, `buscar repositório por ID ${id}`);
  }
};

exports.buscarRepositoriosPorProjeto = async function (projetoId) {
  try {
    const query = `
      SELECT r.id, r.nome, p.nome as projeto
      FROM REPOSITORIOS r
      JOIN PROJETOS p ON r.projetosId_fk = p.id
      WHERE r.projetosId_fk = @param1
      ORDER BY r.id ASC
    `;
    
    const result = await base.executeQuery(query, [projetoId]);
    
    if (result.recordset.length === 0) {
      throw new NotFoundError('Repositórios', `projeto ${projetoId}`);
    }
    
    return result.recordset;
  } catch (error) {
    if (error instanceof NotFoundError) {
      throw error;
    }
    handleDatabaseError(error, `buscar repositórios por projeto ${projetoId}`);
  }
};