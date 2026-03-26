USE XYMISC
-- 1. Criar tabelas com IDENTITY
CREATE TABLE dbo.PROJETOS
("id"   int IDENTITY(1,1) NOT NULL,  -- ✅ IDENTITY(1,1)
 "nome" varchar(50) NOT NULL
);

CREATE TABLE dbo.STATUS_LOG
("id"              tinyint IDENTITY(1,1) NOT NULL,  -- ✅ IDENTITY(1,1)
 "statusAbreviado" char(1) NOT NULL,
 "status"          varchar(15) NOT NULL
);

CREATE TABLE dbo.REPOSITORIOS
("id"            int IDENTITY(1,1) NOT NULL,  -- ✅ IDENTITY(1,1)
 "nome"          varchar(100) NOT NULL,
 "projetosId_fk" int NOT NULL
);

CREATE TABLE dbo.ENTRADAS_FATURAMENTO
("id"                 int IDENTITY(1,1) NOT NULL,  -- ✅ IDENTITY(1,1)
 "statusAbreviado_fk" char(1) NOT NULL,
 "repositorioId_fk"   int NOT NULL,
 "matricula"          varchar(20) NOT NULL,
 "competencia"        varchar(7) NOT NULL,
 "arquivo"            varchar(50) NOT NULL,
 "funcao"             varchar(50) NOT NULL,
 "linha"              int NOT NULL,
 "mensagem"           varchar(max) NOT NULL,
 "data"               datetime NOT NULL
);

-- Índice composto para 'matricula' e 'competencia'
CREATE INDEX idx_matricula_competencia ON dbo.ENTRADAS_FATURAMENTO (matricula, competencia);

-- 2. PRIMARY KEYS
ALTER TABLE dbo."PROJETOS" ADD CONSTRAINT "projetos_id_primary" PRIMARY KEY("id");
ALTER TABLE dbo."STATUS_LOG" ADD CONSTRAINT "status_log_id_primary" PRIMARY KEY("id");
ALTER TABLE dbo."REPOSITORIOS" ADD CONSTRAINT "repositorios_id_primary" PRIMARY KEY("id");
ALTER TABLE dbo."ENTRADAS_FATURAMENTO" ADD CONSTRAINT "entradas_faturamento_id_primary" PRIMARY KEY("id");

-- 3. UNIQUE INDEX
CREATE UNIQUE INDEX status_log_statusabreviado_unique ON dbo."STATUS_LOG"("statusAbreviado");

-- 4. FOREIGN KEYS
ALTER TABLE dbo."REPOSITORIOS"
ADD CONSTRAINT "repositorios_projetosid_fk_foreign" 
FOREIGN KEY("projetosId_fk") REFERENCES dbo."PROJETOS"("id");

ALTER TABLE dbo."ENTRADAS_FATURAMENTO"
ADD CONSTRAINT "entradas_faturamento_repositorioid_fk_foreign" 
FOREIGN KEY("repositorioId_fk") REFERENCES dbo."REPOSITORIOS"("id");

ALTER TABLE dbo."ENTRADAS_FATURAMENTO"
ADD CONSTRAINT "entradas_faturamento_statusabreviado_fk_foreign" 
FOREIGN KEY("statusAbreviado_fk") REFERENCES dbo."STATUS_LOG"("statusAbreviado");
------------------------------------------------------------------------------------

 -- Dados de teste para QualitechLog

USE XYMISC

-- STATUS_LOG
INSERT INTO STATUS_LOG  (statusAbreviado , status ) VALUES
( 'P', 'Pendente'),
( 'A', 'Aprovado'),
( 'R', 'Rejeitado'),
( 'E', 'Em Análise'),
( 'C', 'Cancelado');

-- PROJETOS
INSERT INTO PROJETOS  ( nome ) VALUES
( 'Sistema de Vendas'),
( 'Portal Corporativo'),
( 'App Mobile'),
( 'Dashboard Analytics'),
( 'Sistema Financeiro'),
( 'CRM Cliente'),
( 'Gestão de Estoque'),
( 'Relatórios BI');

-- REPOSITORIOS
INSERT INTO REPOSITORIOS  ( nome , projetosId_fk ) VALUES
('backend-vendas', 1),
('frontend-vendas', 1),
('portal-web', 2),
('mobile-android', 3),
('mobile-ios', 3),
('analytics-dashboard', 4),
('financeiro-core', 5),
('crm-backend', 6),
('estoque-api', 7),
('bi-reports', 8);

-- ENTRADAS_FATURAMENTO
INSERT INTO ENTRADAS_FATURAMENTO  ( statusAbreviado_fk , repositorioId_fk , matricula , competencia , arquivo , funcao , linha , mensagem , data  ) VALUES
('P', 1, 'DEV001', '2024-01', 'vendas-service.js', 'calcularComissao', 45, 'Função executada com sucesso', '2024-01-15 09:30:00'),
('A', 2, 'DEV002', '2024-01', 'vendas-form.vue', 'validarFormulario', 23, 'Validação concluída', '2024-01-15 10:15:00'),
('R', 3, 'DEV003', '2024-01', 'portal-auth.js', 'autenticarUsuario', 67, 'Erro de autenticação', '2024-01-15 11:00:00'),
('E', 4, 'DEV004', '2024-01', 'login-activity.kt', 'registrarLogin', 89, 'Login registrado', '2024-01-15 11:45:00'),
('A', 5, 'DEV005', '2024-01', 'user-profile.swift', 'atualizarPerfil', 34, 'Perfil atualizado', '2024-01-15 12:30:00'),
('P', 6, 'DEV006', '2024-01', 'dashboard-chart.js', 'gerarGrafico', 156, 'Gráfico gerado', '2024-01-15 13:15:00'),
('A', 7, 'DEV007', '2024-01', 'financeiro-controller.java', 'processarPagamento', 78, 'Pagamento processado', '2024-01-15 14:00:00'),
('C', 8, 'DEV008', '2024-01', 'crm-service.ts', 'criarCliente', 45, 'Cliente criado', '2024-01-15 14:45:00'),
('E', 9, 'DEV009', '2024-01', 'estoque-repository.py', 'atualizarEstoque', 123, 'Estoque atualizado', '2024-01-15 15:30:00'),
( 'A', 10, 'DEV010', '2024-01', 'bi-report-generator.js', 'gerarRelatorio', 234, 'Relatório gerado', '2024-01-15 16:15:00'),
( 'P', 1, 'DEV011', '2024-02', 'vendas-api.js', 'listarVendas', 89, 'API executada', '2024-02-01 08:30:00'),
( 'A', 2, 'DEV012', '2024-02', 'vendas-table.vue', 'filtrarVendas', 67, 'Filtro aplicado', '2024-02-01 09:15:00'),
( 'R', 3, 'DEV013', '2024-02', 'portal-menu.js', 'carregarMenu', 45, 'Menu carregado', '2024-02-01 10:00:00'),
( 'E', 4, 'DEV014', '2024-02', 'notification-service.kt', 'enviarNotificacao', 78, 'Notificação enviada', '2024-02-01 10:45:00'),
( 'A', 5, 'DEV015', '2024-02', 'settings-view.swift', 'salvarConfiguracoes', 56, 'Configurações salvas', '2024-02-01 11:30:00'),
( 'P', 6, 'DEV016', '2024-02', 'metrics-calculator.js', 'calcularMetricas', 189, 'Métricas calculadas', '2024-02-01 12:15:00'),
( 'A', 7, 'DEV017', '2024-02', 'conta-service.java', 'criarConta', 92, 'Conta criada', '2024-02-01 13:00:00'),
( 'C', 8, 'DEV018', '2024-02', 'lead-controller.ts', 'processarLead', 134, 'Lead processado', '2024-02-01 13:45:00'),
( 'E', 9, 'DEV019', '2024-02', 'produto-service.py', 'cadastrarProduto', 67, 'Produto cadastrado', '2024-02-01 14:30:00'),
( 'A', 10, 'DEV020', '2024-02', 'export-service.js', 'exportarDados', 145, 'Dados exportados', '2024-02-01 15:15:00'),
( 'P', 1, 'DEV021', '2024-03', 'vendas-validator.js', 'validarVenda', 78, 'Venda validada', '2024-03-01 08:00:00'),
( 'A', 2, 'DEV022', '2024-03', 'vendas-modal.vue', 'abrirModal', 34, 'Modal aberto', '2024-03-01 08:45:00'),
( 'R', 3, 'DEV023', '2024-03', 'portal-search.js', 'buscarConteudo', 123, 'Busca realizada', '2024-03-01 09:30:00'),
( 'E', 4, 'DEV024', '2024-03', 'permission-checker.kt', 'verificarPermissao', 89, 'Permissão verificada', '2024-03-01 10:15:00'),
( 'A', 5, 'DEV025', '2024-03', 'profile-editor.swift', 'editarPerfil', 156, 'Perfil editado', '2024-03-01 11:00:00'),
( 'P', 6, 'DEV026', '2024-03', 'data-processor.js', 'processarDados', 267, 'Dados processados', '2024-03-01 11:45:00'),
( 'A', 7, 'DEV027', '2024-03', 'transfer-service.java', 'realizarTransferencia', 178, 'Transferência realizada', '2024-03-01 12:30:00'),
( 'C', 8, 'DEV028', '2024-03', 'opportunity-service.ts', 'criarOportunidade', 89, 'Oportunidade criada', '2024-03-01 13:15:00'),
( 'E', 9, 'DEV029', '2024-03', 'categoria-service.py', 'criarCategoria', 45, 'Categoria criada', '2024-03-01 14:00:00'),
( 'A', 10, 'DEV030', '2024-03', 'scheduler-service.js', 'agendarRelatorio', 234, 'Relatório agendado', '2024-03-01 14:45:00');



-- Verificar dados
SELECT * FROM STATUS_LOG 
SELECT * FROM PROJETOS 
SELECT * FROM REPOSITORIOS 
SELECT * FROM ENTRADAS_FATURAMENTO ;



-- Verificar dados
-- SELECT 'STATUS_LOG' as tabela, COUNT(*) as total FROM STATUS_LOG 
-- UNION ALL
-- SELECT 'PROJETOS' as tabela, COUNT(*) as total FROM PROJETOS 
-- UNION ALL
-- SELECT 'REPOSITORIOS' as tabela, COUNT(*) as total FROM REPOSITORIOS 
-- UNION ALL
-- SELECT 'ENTRADAS_FATURAMENTO' as tabela, COUNT(*) as total FROM ENTRADAS_FATURAMENTO ;


/*



delete ENTRADAS_FATURAMENTO


IF OBJECT_ID('dbo.ENTRADAS_FATURAMENTO', 'U') IS NOT NULL
    DROP TABLE dbo.ENTRADAS_FATURAMENTO;

-- 2. Remover tabela que depende de PROJETOS
IF OBJECT_ID('dbo.REPOSITORIOS', 'U') IS NOT NULL
    DROP TABLE dbo.REPOSITORIOS;

-- 3. Remover tabelas independentes
IF OBJECT_ID('dbo.STATUS_LOG', 'U') IS NOT NULL
    DROP TABLE dbo.STATUS_LOG;

IF OBJECT_ID('dbo.PROJETOS', 'U') IS NOT NULL
    DROP TABLE dbo.PROJETOS;


DROP TABLE [DBO].[STATUS_LOG]
DROP TABLE [DBO].[REPOSITORIOS]
DROP TABLE [DBO].[PROJETOS]
DROP TABLE [DBO].[ENTRADAS_FATURAMENTO]
 
DROP TABLE [GPQC\osouza].[STATUS_LOG]
DROP TABLE [GPQC\osouza].[REPOSITORIOS]
DROP TABLE [GPQC\osouza].[PROJETOS]
DROP TABLE [GPQC\osouza].[ENTRADAS_FATURAMENTO]

*/

