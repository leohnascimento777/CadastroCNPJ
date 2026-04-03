/**
 * Porta de saída: contrato para persistência de empresas.
 * Desacopla os use cases do banco de dados concreto.
 */
class IEmpresaRepository {
  /**
   * @param {object} dados
   * @returns {Promise<{id: number, updated: boolean}>}
   */
  async salvar(dados) {
    throw new Error(`${this.constructor.name} deve implementar salvar()`);
  }

  /**
   * @returns {Promise<object[]>}
   */
  async listar() {
    throw new Error(`${this.constructor.name} deve implementar listar()`);
  }
}

module.exports = IEmpresaRepository;
