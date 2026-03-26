// Classes de erro personalizadas para a aplicação

class DatabaseError extends Error {
  constructor(message, originalError = null) {
    super(message);
    this.name = 'DatabaseError';
    this.status = 500;
    this.error = message;
    this.originalError = originalError;
  }
}

class NotFoundError extends Error {
  constructor(entity, id) {
    super(`${entity} com ID ${id} não encontrado`);
    this.name = 'NotFoundError';
    this.status = 404;
    this.error = `${entity} com ID ${id} não encontrado`;
    this.entity = entity;
    this.id = id;
  }
}

class BusinessError extends Error {
  constructor(message, details = null) {
    super(message);
    this.name = 'BusinessError';
    this.status = 400;
    this.error = message;
    this.details = details;
  }
}

class ValidationError extends Error {
  constructor(message, field = null) {
    super(message);
    this.name = 'ValidationError';
    this.status = 400;
    this.error = message;
    this.field = field;
  }
}

// Função para tratar erros de banco de dados
function handleDatabaseError(error, context) {
  console.error(`Erro de banco de dados em ${context}:`, error);
  
  if (error.name === 'DatabaseError' || error.name === 'NotFoundError' || error.name === 'BusinessError') {
    throw error;
  }
  
  throw new DatabaseError(`Erro no banco de dados durante ${context}`, error);
}

module.exports = {
  DatabaseError,
  NotFoundError,
  BusinessError,
  ValidationError,
  handleDatabaseError
};
