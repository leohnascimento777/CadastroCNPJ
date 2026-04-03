const { Router } = require('express');
const { empresaRules, validate } = require('../middlewares/validateRequest');

function empresaRoutes(empresaController) {
  const router = Router();
  router.get('/', empresaController.listar);
  router.post('/', empresaRules, validate, empresaController.criar);
  return router;
}

module.exports = empresaRoutes;
