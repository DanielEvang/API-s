const logServico = require('../servicos/logServico');

exports.obterLog = async function (req, res) {
  try {
    const resultado = await logServico.buscarLog();
    res.json({
      success: true,
      data: resultado
    });
  } catch (error) {
    res.status(error.status || 500).json({
      success: false,
      error: error.error
    });
  }
};

exports.obterLogPorId = async function (req, res) {
  try {
    const resultado = await logServico.buscarLogId(parseInt(req.params.id));
    res.json({
      success: true,
      data: resultado
    });
  } catch (error) {
    res.status(error.status || 500).json({
      success: false,
      error: error.error
    });
  }
};

exports.gravarLog = async function (req, res) {
  try {
    const isArray = Array.isArray(req.body);
    const items = isArray ? req.body : [req.body];

    if (isArray) {
      try {
        const resultado = await logServico.criarLogEmLote(items);
        res.status(201).json({
          success: true,
          message: resultado.message,
          totalProcessados: resultado.totalProcessados,
          sucessos: resultado.sucessos,
          erros: resultado.erros
        });
      } catch (error) {
        res.status(400).json({
          success: false,
          error: error.error || error.message,
          totalProcessados: items.length,
          sucessos: 0,
          erros: items.length
        });
      }
    } else {
      try {
        const resultado = await logServico.criarLogEmLote(items[0]);
        res.status(201).json({
          success: true,
          message: resultado.message,
          data: resultado
        });
      } catch (error) {
        res.status(400).json({
          success: false,
          error: error.error || error.message
        });
      }
    }
  } catch (error) {
    res.status(error.status || 500).json({
      success: false,
      error: error.error
    });
  }
};


