const IEmpresaRepository = require('../ports/IEmpresaRepository');

class ListarEmpresas {
  /** @param {IEmpresaRepository} empresaRepository */
  constructor(empresaRepository) {
    this.#empresaRepository = empresaRepository;
  }

  #empresaRepository;

  /** @returns {Promise<object[]>} */
  async execute() {
    return this.#empresaRepository.listar();
  }
}

module.exports = ListarEmpresas;
