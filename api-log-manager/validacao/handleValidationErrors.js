const { validationResult } = require('express-validator');

module.exports = function handleValidationErrors(req, res, next) {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    const errorMessages = errors.array().map(error => ({
      field: error.path,
      message: error.msg,
      value: error.value
    }));

    return res.status(400).json({
      success: false,
      error: 'Dados de entrada inválidos',
      details: errorMessages,
      timestamp: new Date().toLocaleString('pt-BR')
    });
  }

  next();
};


