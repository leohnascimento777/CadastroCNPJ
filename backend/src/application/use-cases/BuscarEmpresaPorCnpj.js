const Cnpj = require('../../domain/value-objects/Cnpj');
const ICnpjGateway = require('../ports/ICnpjGateway');

class BuscarEmpresaPorCnpj {
  /** @param {ICnpjGateway} cnpjGateway */
  constructor(cnpjGateway) {
    this.#cnpjGateway = cnpjGateway;
  }

  #cnpjGateway;

  /**
   * @param {string} cnpjRaw
   * @returns {Promise<import('../../domain/entities/Empresa')>}
   */
  async execute(cnpjRaw) {
    const cnpj = new Cnpj(cnpjRaw);
    return this.#cnpjGateway.buscar(cnpj.value);
  }
}

module.exports = BuscarEmpresaPorCnpj;
