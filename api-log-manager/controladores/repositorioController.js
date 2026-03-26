const logServico = require('../servicos/logServico');

exports.obterRepositorios = async function (req, res) {
  try {
    const resultado = await logServico.buscarRepositorios();
    res.json({ success: true, data: resultado });
  } catch (error) {
    res.status(error.status || 500).json({ success: false, error: error.error });
  }
};

exports.obterRepositorioPorId = async function (req, res) {
  try {
    const resultado = await logServico.buscarRepositorioId(parseInt(req.params.id));
    res.json({ success: true, data: resultado });
  } catch (error) {
    res.status(error.status || 500).json({ success: false, error: error.error });
  }
};

exports.obterRepositoriosPorProjeto = async function (req, res) {
  try {
    const resultado = await logServico.buscarRepositoriosPorProjeto(parseInt(req.params.projetoId));
    res.json({ success: true, data: resultado });
  } catch (error) {
    res.status(error.status || 500).json({ success: false, error: error.error });
  }
};


