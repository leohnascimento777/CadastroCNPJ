/**
 * Porta de saída: contrato para consulta de CNPJ em fonte externa.
 * Qualquer gateway que implemente este contrato pode ser injetado
 * nos use cases sem que eles conheçam a implementação concreta.
 */
class ICnpjGateway {
  /**
   * @param {string} cnpj - 14 dígitos
   * @returns {Promise<import('../../domain/entities/Empresa')>}
   */
  async buscar(cnpj) {
    throw new Error(`${this.constructor.name} deve implementar buscar()`);
  }
}

module.exports = ICnpjGateway;
