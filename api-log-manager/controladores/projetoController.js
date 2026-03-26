const logServico = require('../servicos/logServico');

exports.obterProjetos = async function (req, res) {
  try {
    const resultado = await logServico.buscarProjetos();
    res.json({ success: true, data: resultado });
  } catch (error) {
    res.status(error.status || 500).json({ success: false, error: error.error });
  }
};

exports.obterProjetoPorId = async function (req, res) {
  try {
    const resultado = await logServico.buscarProjetoId(parseInt(req.params.id));
    res.json({ success: true, data: resultado });
  } catch (error) {
    res.status(error.status || 500).json({ success: false, error: error.error });
  }
};


