module.exports = function createErrorMiddleware(logger) {
  return function errorMiddleware(error, req, res, next) {
    logger.error('Erro capturado pelo middleware global', {
      message: error.message,
      stack: error.stack,
      statusCode: error.statusCode || error.status || 500,
      method: req.method,
      url: req.url,
      ip: req.ip || req.connection.remoteAddress,
      userAgent: req.get('User-Agent'),
      timestamp: new Date().toLocaleString('pt-BR')
    });

    const statusCode = error.statusCode || error.status || 500;

    const errorResponse = {
      success: false,
      error: error.message || 'Erro interno do servidor',
      timestamp: new Date().toLocaleString('pt-BR')
    };

    if (error.details) {
      errorResponse.details = error.details;
    }

    if (process.env.NODE_ENV === 'development') {
      errorResponse.stack = error.stack;
      errorResponse.request = {
        method: req.method,
        url: req.url,
        ip: req.ip || req.connection.remoteAddress
      };
    }

    res.status(statusCode).json(errorResponse);
  };
};


