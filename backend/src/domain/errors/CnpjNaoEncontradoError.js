const DomainError = require('./DomainError');

class CnpjNaoEncontradoError extends DomainError {
  constructor() {
    super('CNPJ não encontrado', 404);
  }
}

module.exports = CnpjNaoEncontradoError;
