const jwt = require('jsonwebtoken');
const { jwtSecret } = require('../config/auth');
const { fail } = require('../utils/response');

// Exige un token válido en el header Authorization: Bearer <token>
exports.authenticate = (req, res, next) => {
  const header = req.headers.authorization || '';
  const [scheme, token] = header.split(' ');

  if (scheme !== 'Bearer' || !token) {
    return fail(res, 401, 'Debes iniciar sesión');
  }

  try {
    const payload = jwt.verify(token, jwtSecret);
    req.user = { id: Number(payload.sub), nombre: payload.nombre, email: payload.email, role: payload.role };
    next();
  } catch (error) {
    const message = error.name === 'TokenExpiredError' ? 'Tu sesión expiró, vuelve a ingresar' : 'Token inválido';
    return fail(res, 401, message);
  }
};

// Exige que el usuario autenticado tenga alguno de los roles indicados
exports.authorize = (...roles) => (req, res, next) => {
  if (!req.user || !roles.includes(req.user.role)) {
    return fail(res, 403, 'No tienes permisos para realizar esta acción');
  }
  next();
};
