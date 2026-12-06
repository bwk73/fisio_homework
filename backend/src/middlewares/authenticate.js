// valida o token: responde "quem é você"
const jwt = require('jsonwebtoken');
const AppError = require('../utils/AppError');

function authenticate(req, res, next) {
  const [type, token] = (req.headers.authorization || '').split(' ');

  if (type !== 'Bearer' || !token) {
    throw new AppError('Token ausente.', 401, 'UNAUTHORIZED');
  }

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET, { algorithms: ['HS256'] });
    req.user = { id: Number(payload.sub), role: payload.role };
    next();
  } catch {
    throw new AppError('Token inválido ou expirado', 401, 'UNAUTHORIZED');
  }
}

module.exports = authenticate;