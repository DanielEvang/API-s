const logServico = require('../servicos/logServico');

/**
 * Gerenciador de status válidos
 * Sempre busca diretamente no banco de dados (sem cache)
 */
class StatusManager {
  constructor() {
    // Não usa cache - sempre busca no banco
  }


  /**
   * Obtém os status válidos sempre buscando na base (ASSÍNCRONO)
   * Sempre consulta o banco de dados para garantir dados atualizados
   */
  async getStatusValidos() {
    try {
      console.log('🔍 Buscando status válidos na base de dados...');
      const statusDoBanco = await require('../servicos/logServico').buscarStatusValidos();
      
      if (statusDoBanco && statusDoBanco.length > 0) {
        console.log('✅ Status válidos encontrados na base:', statusDoBanco);
        return statusDoBanco;
      } else {
        console.warn('⚠️  Nenhum status encontrado na base - status não localizados');
        return [];
      }
    } catch (error) {
      console.error('❌ Erro ao buscar status válidos na base:', error.message);
      console.warn('❌ Status não localizados - erro na consulta ao banco');
      return [];
    }
  }

  /**
   * Força atualização dos status do banco (não necessário - sempre busca na base)
   */
  async atualizarStatus() {
    console.log('🔄 Buscando status atualizados na base...');
    return await this.getStatusValidos();
  }

  /**
   * Obtém informações de status do manager
   */
  async getInfo() {
    const statusValidos = await this.getStatusValidos();
    return {
      statusValidos: statusValidos,
      count: statusValidos.length,
      modoBusca: 'Busca direta no banco de dados',
      cache: false,
      ultimaConsulta: new Date().toISOString()
    };
  }

}

// Instância singleton
const statusManager = new StatusManager();

module.exports = statusManager;
