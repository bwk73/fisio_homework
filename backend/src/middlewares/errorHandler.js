const AppError = require('../utils/AppError');

// 404 para rotas inexistentes (vai depois de todas as rotas)
function notFoundHandler(req, res, next) {
  next(new AppError(`Rota não encontrada: ${req.method} ${req.originalUrl}`, 404, 'NOT_FOUND'));
}

// Handler global (tem que ter 4 parâmetros, e ir por último)
function errorHandler(err, req, res, next) {
  if (res.headersSent) return next(err);

  // JSON malformado no body (erro do express.json)
  if (err.type === 'entity.parse.failed') {
    err = new AppError('JSON inválido no corpo da requisição', 400, 'INVALID_JSON');
  }

  const isAppError = err instanceof AppError;
  const statusCode = isAppError ? err.statusCode : 500;

  // Loga só o que é bug; erros esperados não precisam de stack
  if (!isAppError) console.error(err);

  res.status(statusCode).json({
    status: 'error',
    code: isAppError ? err.code : 'INTERNAL_ERROR',
    message: isAppError ? err.message : 'Erro interno do servidor',
  });
}

module.exports = { notFoundHandler, errorHandler };