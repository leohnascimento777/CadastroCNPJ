const { Router } = require('express');

function cnpjRoutes(cnpjController) {
  const router = Router();
  router.get('/:cnpj', cnpjController.buscar);
  return router;
}

module.exports = cnpjRoutes;
