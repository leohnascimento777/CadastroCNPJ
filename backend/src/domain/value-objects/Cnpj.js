const CnpjInvalidoError = require('../errors/CnpjInvalidoError');

class Cnpj {
  #value;

  constructor(raw) {
    const digits = String(raw).replace(/\D/g, '');
    if (digits.length !== 14) throw new CnpjInvalidoError();
    this.#value = digits;
  }

  get value() {
    return this.#value;
  }

  toString() {
    return this.#value;
  }
}

module.exports = Cnpj;
