require('dotenv').config({ override: true });

const express = require("express");
const cors = require("cors");
const { body, param, query, validationResult } = require('express-validator');
const logServico = require("./servicos/logServico");
const { 
  validarEntradaLog, 
  validarId, 
  validarStatusAbreviado 
} = require("./validacao");
const winston = require('winston');
const path = require('path');
const logRequisicao = require('./log/logRequisicao');
const app = express();

/**
 * Configurações da aplicação carregadas do ambiente
 */
const PORT = process.env.API_PORT || 3001;
const NODE_ENV = process.env.NODE_ENV || 'development';
const CORS_ORIGIN = process.env.CORS_ORIGIN || '*';
const LOG_LEVEL = process.env.LOG_LEVEL || 'info';
const LOG_MAX_SIZE = parseInt(process.env.LOG_MAX_SIZE) || 5242880;
const LOG_MAX_FILES = parseInt(process.env.LOG_MAX_FILES) || 5;

// Configuração do CORS com origem específica
app.use(cors({
  origin: CORS_ORIGIN,
  credentials: true,
}));
app.use(express.json());

/**
 * Configuração do logger Winston com parâmetros do ambiente
 */
const logger = winston.createLogger({
  level: LOG_LEVEL,
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.json()
  ),
  transports: [
    new winston.transports.Console({
      format: winston.format.combine(
        winston.format.colorize(),
        winston.format.simple()
      )
    }),
    new winston.transports.File({
      filename: path.join(__dirname, 'logs/app.log'),
      maxsize: LOG_MAX_SIZE,
      maxFiles: LOG_MAX_FILES
    }),
    new winston.transports.File({
      filename: path.join(__dirname, 'logs/error.log'),
      level: 'error',
      maxsize: LOG_MAX_SIZE,
      maxFiles: LOG_MAX_FILES
    })
  ]
});

// Middleware de logging de requisições
app.use(logRequisicao(logger));

// Middleware para capturar erros de validação (agora em validacao/handleValidationErrors)
const { handleValidationErrors } = require('./validacao');

/**
 * Configuração das rotas da API com versionamento
 */
const logsRouter = require('./rotas/logs');
const statusLogRouter = require('./rotas/statusLog');
const projetosRouter = require('./rotas/projetos');
const repositoriosRouter = require('./rotas/repositorios');

// API v1 - Versionamento implementado
app.use('/api/v1', logsRouter);
app.use('/api/v1', statusLogRouter);
app.use('/api/v1', projetosRouter);
app.use('/api/v1', repositoriosRouter);

// Manter compatibilidade com versão sem versionamento (deprecated)
app.use('/api', logsRouter);
app.use('/api', statusLogRouter);
app.use('/api', projetosRouter);
app.use('/api', repositoriosRouter);

// Middleware de tratamento de erros global
const { criarMiddlewareErro } = require('./validacao');
app.use(criarMiddlewareErro(logger));

/**
 * Inicialização do servidor
 */
app.listen(PORT, () => {
  logger.info('API iniciada com sucesso', {
    port: PORT,
    env: NODE_ENV,
    corsOrigin: CORS_ORIGIN,
    logLevel: LOG_LEVEL,
    timestamp: new Date().toLocaleString('pt-BR')
  });
  
  console.log(`🚀 API rodando em http://localhost:${PORT}`);
  console.log(`📝 Versão da API: v1 disponível em /api/v1`);
  console.log(`🌍 Ambiente: ${NODE_ENV}`);
  console.log(`🔒 CORS configurado para: ${CORS_ORIGIN}`);
});

module.exports = app;
