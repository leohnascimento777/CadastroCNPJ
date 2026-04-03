const CNAES_PERMITIDOS = new Set(['7911200', '7912100', '7990200']);

class Cnae {
  #codigo;
  #descricao;

  constructor(codigo, descricao = '') {
    this.#codigo = String(codigo || '').replace(/\D/g, '');
    this.#descricao = descricao;
  }

  get codigo() {
    return this.#codigo;
  }

  get descricao() {
    return this.#descricao;
  }

  get elegivel() {
    return CNAES_PERMITIDOS.has(this.#codigo);
  }

  static get codesPermitidos() {
    return [...CNAES_PERMITIDOS];
  }
}

module.exports = Cnae;
