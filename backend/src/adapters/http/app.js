const express = require('express');
const cors = require('cors');
const requestLogger = require('./middlewares/requestLogger');
const errorHandler = require('./middlewares/errorHandler');
const cnpjRoutes = require('./routes/cnpj.routes');
const empresaRoutes = require('./routes/empresa.routes');

function createApp(cnpjController, empresaController) {
  const app = express();

  app.use(cors());
  app.use(express.json());
  app.use(requestLogger);

  app.use('/cnpj', cnpjRoutes(cnpjController));
  app.use('/empresa', empresaRoutes(empresaController));

  app.use(errorHandler);

  return app;
}

module.exports = { createApp };
