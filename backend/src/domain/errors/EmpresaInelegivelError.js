const DomainError = require('./DomainError');

class EmpresaInelegivelError extends DomainError {
  constructor(motivo) {
    super(`Empresa não elegível para cadastro (${motivo})`, 400);
  }
}

module.exports = EmpresaInelegivelError;
