// olha o role: responde "o que você pode fazer"
const AppError = require('../utils/AppError');

function authorize(...allowedRoles) {
  return (req, res, next) => {
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      throw new AppError('Acesso negado.', 403, 'FORBIDDEN');
    }
    next();
  };
}

module.exports = authorize;