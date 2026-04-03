const DomainError = require('../../../domain/errors/DomainError');

function errorHandler(err, req, res, _next) {
  const statusCode = err.statusCode || err.status || 500;
  const message = err.message || 'Erro interno do servidor';

  console.error(`[ERRO] ${req.method} ${req.path} → ${statusCode}: ${message}`);
  if (statusCode >= 500) console.error(err.stack);

  res.status(statusCode).json({ error: message });
}

module.exports = errorHandler;
