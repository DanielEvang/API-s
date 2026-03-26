const isDevelopment = process.env.NODE_ENV === 'development';

module.exports = function createRequestLogger(logger) {
  if (!isDevelopment) {
    return function noOpRequestLogger(req, res, next) {
      next();
    };
  }

  return function requestLogger(req, res, next) {
    const start = Date.now();

    logger.info('Requisição recebida', {
      method: req.method,
      url: req.url,
      ip: req.ip || req.connection.remoteAddress,
      userAgent: req.get('User-Agent')
    });

    const originalSend = res.send;
    res.send = function(data) {
      const duration = Date.now() - start;

      const logData = {
        method: req.method,
        url: req.url,
        statusCode: res.statusCode,
        duration: `${duration}ms`,
        timestamp: new Date().toLocaleString('pt-BR'),
        dataHoraLocal: new Date().toLocaleString('pt-BR')
      };

      if (res.statusCode === 400 && data) {
        try {
          const errorData = typeof data === 'string' ? JSON.parse(data) : data;
          if (errorData.details && Array.isArray(errorData.details)) {
            logData.errosValidacao = errorData.details.map(error => ({
              campo: error.field,
              mensagem: error.message,
              valorRecebido: error.value
            }));
          }
        } catch (parseError) {
          logData.erroParse = 'Erro ao parsear dados de erro';
        }
      }

      logger.info('Resposta enviada', logData);

      originalSend.call(this, data);
    };

    next();
  };
};


