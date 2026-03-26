const sql = require('mssql');
const { DatabaseError } = require('../utils/erros');
const { devLog, devWarn, devError } = require('../utils/devLog');

class DatabaseService {
  constructor() {
    this.config = {
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      server: process.env.DB_SERVER,
      database: process.env.DB_DATABASE,
      options: {
        encrypt: false,
        trustServerCertificate: true,
        enableArithAbort: true
      },
      pool: {
        max: 10,
        min: 0,
        idleTimeoutMillis: 30000,
        acquireTimeoutMillis: 30000,
        createTimeoutMillis: 30000,
        destroyTimeoutMillis: 5000,
        reapIntervalMillis: 1000,
        createRetryIntervalMillis: 200
      }
    };
    this.pool = null;
  }

  async connect() {
    try {
      if (!this.pool) {
        this.pool = await sql.connect(this.config);
        devLog('Conectado ao SQL Server');
      }
      return this.pool;
    } catch (error) {
      throw new DatabaseError('Erro ao conectar ao SQL Server', error);
    }
  }

  async executeQuery(query, params = []) {
    let connection = null;
    try {
      connection = await this.connect();
      const request = connection.request();
      
      // Adicionar parâmetros com sanitização
      params.forEach((param, index) => {
        const sanitizedParam = this.sanitizeParam(param);
        request.input(`param${index + 1}`, sanitizedParam);
      });
      
      devLog('Executando query:', query.substring(0, 100) + '...');
      
      const result = await request.query(query);
      
      devLog('Query executada com sucesso');
      
      return result;
    } catch (error) {
      throw new DatabaseError('Erro na execução da query', error);
    }
  }

  async executeStoredProcedure(procedureName, params = []) {
    let connection = null;
    try {
      connection = await this.connect();
      const request = connection.request();
      
      // Adicionar parâmetros
      params.forEach((param, index) => {
        const sanitizedParam = this.sanitizeParam(param);
        request.input(`param${index + 1}`, sanitizedParam);
      });
      
      devLog('Executando stored procedure:', procedureName);
      
      const result = await request.execute(procedureName);
      
      devLog('Stored procedure executada com sucesso');
      
      return result;
    } catch (error) {
      devError('Erro na stored procedure:', error.message);
      throw error;
    }
  }

  // Sanitização de parâmetros
  sanitizeParam(param) {
    if (param === null || param === undefined) {
      return null;
    }
    
    if (typeof param === 'string') {
      // Remover caracteres perigosos
      return param.replace(/[<>'"]/g, '');
    }
    
    return param;
  }

  async close() {
    try {
      if (this.pool) {
        await this.pool.close();
        this.pool = null;
        devLog('Conexão com banco fechada');
      }
    } catch (error) {
      devError('Erro ao fechar conexão:', error.message);
    }
  }

  // Verificar saúde da conexão
  async healthCheck() {
    try {
      const result = await this.executeQuery('SELECT 1 as health');
      return result.recordset[0].health === 1;
    } catch (error) {
      devWarn('Health check falhou:', error.message);
      return false;
    }
  }
}

// Instância singleton
let databaseInstance = null;

// Função para obter instância
const getDatabaseInstance = () => {
  if (!databaseInstance) {
    databaseInstance = new DatabaseService();
  }
  return databaseInstance;
};

// EXPORTS DOS MÉTODOS:
exports.executeQuery = async function(query, params = []) {
  const db = getDatabaseInstance();
  return await db.executeQuery(query, params);
};

exports.executeStoredProcedure = async function(procedureName, params = []) {
  const db = getDatabaseInstance();
  return await db.executeStoredProcedure(procedureName, params);
};

exports.connect = async function() {
  const db = getDatabaseInstance();
  return await db.connect();
};

exports.close = async function() {
  const db = getDatabaseInstance();
  return await db.close();
};

exports.healthCheck = async function() {
  const db = getDatabaseInstance();
  return await db.healthCheck();
};

// EXPORT DA CLASSE TAMBÉM:
module.exports.DatabaseService = DatabaseService;