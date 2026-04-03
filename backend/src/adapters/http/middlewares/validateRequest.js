const { body, validationResult } = require('express-validator');

const empresaRules = [
  body('cnpj')
    .notEmpty().withMessage('CNPJ é obrigatório')
    .matches(/^\d{14}$/).withMessage('CNPJ deve conter 14 dígitos numéricos'),
  body('razao_social')
    .notEmpty().withMessage('Razão social é obrigatória')
    .isLength({ max: 200 }).withMessage('Razão social muito longa'),
  body('email')
    .optional({ checkFalsy: true })
    .isEmail().withMessage('E-mail inválido'),
  body('telefone')
    .optional({ checkFalsy: true })
    .isLength({ max: 20 }).withMessage('Telefone muito longo'),
  body('socios')
    .optional()
    .isArray().withMessage('Sócios deve ser uma lista'),
];

function validate(req, res, next) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
}

module.exports = { empresaRules, validate };
