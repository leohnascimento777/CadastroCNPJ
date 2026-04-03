const DomainError = require('./DomainError');

class CnpjInvalidoError extends DomainError {
  constructor() {
    super('CNPJ deve conter 14 dígitos numéricos', 400);
  }
}

module.exports = CnpjInvalidoError;
