const logServico = require('../servicos/logServico');

exports.obterStatusLog = async function (req, res) {
  try {
    const resultado = await logServico.buscarStatusLog();
    res.json({ success: true, data: resultado });
  } catch (error) {
    res.status(error.status || 500).json({ success: false, error: error.error });
  }
};

exports.obterStatusLogPorId = async function (req, res) {
  try {
    const resultado = await logServico.buscarStatusLogId(parseInt(req.params.id));
    res.json({ success: true, data: resultado });
  } catch (error) {
    res.status(error.status || 500).json({ success: false, error: error.error });
  }
};

exports.obterStatusLogPorAbreviado = async function (req, res) {
  try {
    const resultado = await logServico.buscarStatusLogPorAbreviado(req.params.statusAbreviado);
    res.json({ success: true, data: resultado });
  } catch (error) {
    res.status(error.status || 500).json({ success: false, error: error.error });
  }
};

/**
 * Obter apenas os status válidos (statusAbreviado) do banco de dados
 * Endpoint útil para sincronizar validações e frontend
 * 
 * @route GET /api/statusValidos
 * @returns {Array<string>} Array de status válidos: ['P', 'A', 'R', 'C']
 */
exports.obterStatusValidos = async function (req, res) {
  try {
    const statusValidos = await logServico.buscarStatusValidos();
    
    if (statusValidos.length === 0) {
      res.json({ 
        success: true, 
        data: statusValidos,
        count: 0,
        message: 'Status não localizados no banco de dados',
        description: 'Nenhum status válido encontrado para validação de logs'
      });
    } else {
      res.json({ 
        success: true, 
        data: statusValidos,
        count: statusValidos.length,
        description: 'Status válidos para validação de logs'
      });
    }
  } catch (error) {
    res.status(error.status || 500).json({ 
      success: false, 
      error: error.error || 'Erro ao buscar status válidos'
    });
  }
};

/**
 * Atualizar os status válidos em memória a partir do banco
 * Força o StatusManager a recarregar os dados
 * 
 * @route POST /api/statusValidos/atualizar
 * @returns {Object} Status atualizados e informações do StatusManager
 */
exports.atualizarStatusValidos = async function (req, res) {
  try {
    const statusManager = require('../validacao/statusManager');
    const statusValidos = await statusManager.atualizarStatus();
    const info = await statusManager.getInfo();
    
    res.json({ 
      success: true, 
      message: 'Status válidos atualizados com sucesso',
      data: statusValidos,
      info: {
        count: info.count,
        modoBusca: info.modoBusca,
        cache: info.cache,
        ultimaConsulta: info.ultimaConsulta
      }
    });
  } catch (error) {
    res.status(error.status || 500).json({ 
      success: false, 
      error: error.error || 'Erro ao atualizar status válidos'
    });
  }
};

/**
 * Obter informações detalhadas do StatusManager
 * 
 * @route GET /api/statusValidos/info
 * @returns {Object} Informações completas do StatusManager
 */
exports.obterInfoStatusManager = async function (req, res) {
  try {
    const statusManager = require('../validacao/statusManager');
    const info = await statusManager.getInfo();
    
    res.json({ 
      success: true, 
      data: {
        statusValidos: info.statusValidos,
        count: info.count,
        modoBusca: info.modoBusca,
        cache: info.cache,
        ultimaConsulta: info.ultimaConsulta,
        statusLocalizados: info.count > 0,
        mensagem: info.count === 0 ? 'Status não localizados no banco de dados' : `${info.count} status encontrados`
      }
    });
  } catch (error) {
    res.status(error.status || 500).json({ 
      success: false, 
      error: error.error || 'Erro ao obter informações do StatusManager'
    });
  }
};
