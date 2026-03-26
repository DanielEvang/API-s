# API Log Manager - Qualitech

API para gerenciamento de logs de faturamento com integração ao SQL Server.

## 🚀 Getting Started

### Pré-requisitos
- Node.js 12.x ou superior
- SQL Server
- Banco de dados `QualitechLog` configurado

### Instalação

1. **Clone o repositório**
```bash
git clone <repository-url>
cd api-log-manager
```

2. **Instale as dependências**
```bash
npm install
```

3. **Configure o arquivo .env**
```env
API_PORT=3001
NODE_ENV=development
DB_USER=sa
DB_PASSWORD=123456
DB_SERVER=localhost
DB_DATABASE=QualitechLog
```

4. **Execute a aplicação**
```bash
npm start
# ou para desenvolvimento
npm run dev
```

## 📚 API Reference

### Endpoints de Log

#### GET `/api/obterLog`
Busca todas as entradas de log com paginação.

**Parâmetros de Query:**
- `page` (opcional): Número da página (padrão: 1)
- `limit` (opcional): Itens por página (padrão: 10, máximo: 100)

**Exemplo:**
```bash
GET /api/obterLog?page=1&limit=10
```

#### GET `/api/obterLog/:id`
Busca uma entrada de log específica por ID.

**Exemplo:**
```bash
GET /api/obterLog/1
```

#### POST `/api/gravarLog`
Cria uma nova entrada de log. Aceita objeto único ou array de objetos.

**Exemplo:**
```bash
POST /api/gravarLog
Content-Type: application/json

{
  "matricula": "DEV001",
  "competencia": "2024-01",
  "arquivo": "vendas-service.js",
  "funcao": "calcularComissao",
  "linha": 45,
  "mensagem": "Função executada com sucesso",
  "statusAbreviado": "P",
  "repositorioId": 1
}
```

### Endpoints de Status Log

#### GET `/api/obterStatusLog`
Busca todos os status logs com paginação.

**Parâmetros de Query:**
- `page` (opcional): Número da página (padrão: 1)
- `limit` (opcional): Itens por página (padrão: 10, máximo: 100)

**Exemplo:**
```bash
GET /api/obterStatusLog?page=1&limit=10
```

#### GET `/api/obterStatusLog/:id`
Busca um status log específico por ID.

**Exemplo:**
```bash
GET /api/obterStatusLog/1
```

#### GET `/api/obterStatusLog/abreviado/:statusAbreviado`
Busca um status log por sua abreviação.

**Exemplo:**
```bash
GET /api/obterStatusLog/abreviado/P
```

### Endpoints de Projetos

#### GET `/api/obterProjetos`
Busca todos os projetos com paginação.

**Parâmetros de Query:**
- `page` (opcional): Número da página (padrão: 1)
- `limit` (opcional): Itens por página (padrão: 10, máximo: 100)

**Exemplo:**
```bash
GET /api/obterProjetos?page=1&limit=10
```

#### GET `/api/obterProjetos/:id`
Busca um projeto específico por ID.

**Exemplo:**
```bash
GET /api/obterProjetos/1
```

### Endpoints de Repositórios

#### GET `/api/obterRepositorios`
Busca todos os repositórios com paginação.

**Parâmetros de Query:**
- `page` (opcional): Número da página (padrão: 1)
- `limit` (opcional): Itens por página (padrão: 10, máximo: 100)

**Exemplo:**
```bash
GET /api/obterRepositorios?page=1&limit=10
```

#### GET `/api/obterRepositorios/:id`
Busca um repositório específico por ID.

**Exemplo:**
```bash
GET /api/obterRepositorios/1
```

#### GET `/api/obterRepositorios/projeto/:projetoId`
Busca todos os repositórios de um projeto específico.

**Exemplo:**
```bash
GET /api/obterRepositorios/projeto/1
```

## 🛠️ Tecnologias Utilizadas

- **Node.js** - Runtime JavaScript
- **Express.js** - Framework web
- **MSSQL** - Driver SQL Server
- **Winston** - Sistema de logs
- **Express-validator** - Validação de dados

## 📊 Estrutura do Banco

### Tabelas Principais:
- `ENTRADAS_FATURAMENTO` - Logs de faturamento
- `STATUS_LOG` - Status disponíveis (P=Pendente, A=Aprovado, R=Rejeitado, C=Cancelado)
- `REPOSITORIOS` - Repositórios de código
- `PROJETOS` - Projetos da empresa

## 🔧 Desenvolvimento

### Scripts Disponíveis:
- `npm start` - Inicia a aplicação em produção
- `npm run dev` - Inicia a aplicação em modo desenvolvimento com nodemon

### Logs:
Os logs são salvos em:
- `logs/app.log` - Logs gerais da aplicação
- `logs/error.log` - Logs de erro

## 🤝 Contribuição

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request