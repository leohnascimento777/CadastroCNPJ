const EmpresaInelegivelError = require('../../domain/errors/EmpresaInelegivelError');
const IEmpresaRepository = require('../ports/IEmpresaRepository');

class CadastrarEmpresa {
  /** @param {IEmpresaRepository} empresaRepository */
  constructor(empresaRepository) {
    this.#empresaRepository = empresaRepository;
  }

  #empresaRepository;

  /**
   * @param {object} dados
   * @returns {Promise<{id: number, updated: boolean}>}
   */
  async execute(dados) {
    this.#validarElegibilidade(dados);
    return this.#empresaRepository.salvar(dados);
  }

  #validarElegibilidade({ situacao, cnae_principal }) {
    if (situacao?.toUpperCase() !== 'ATIVA') {
      throw new EmpresaInelegivelError('situação cadastral inativa');
    }

    const elegivel = cnae_principal?.elegivel === true;
    if (!elegivel) {
      throw new EmpresaInelegivelError('CNAE inválido');
    }
  }
}

module.exports = CadastrarEmpresa;
