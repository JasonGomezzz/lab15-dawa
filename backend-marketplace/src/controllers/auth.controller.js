const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { Role, User } = require('../models');
const { jwtSecret, jwtExpiresIn, saltRounds } = require('../config/auth');
const { passwordError, isEmail } = require('../utils/validators');
const { ok, fail } = require('../utils/response');

const publicUser = (user, role) => ({
  id: user.id,
  nombre: user.nombre,
  email: user.email,
  role
});

const signToken = (user) =>
  jwt.sign(
    { nombre: user.nombre, email: user.email, role: user.role },
    jwtSecret,
    { subject: String(user.id), expiresIn: jwtExpiresIn }
  );

exports.register = async (req, res) => {
  try {
    const nombre = String(req.body?.nombre ?? '').trim();
    const email = String(req.body?.email ?? '').trim().toLowerCase();
    const { password } = req.body ?? {};

    if (nombre.length < 2 || nombre.length > 80) {
      return fail(res, 400, 'El nombre debe tener entre 2 y 80 caracteres');
    }
    if (!isEmail(email)) {
      return fail(res, 400, 'Ingresa un correo válido');
    }
    const pwdError = passwordError(password);
    if (pwdError) {
      return fail(res, 400, pwdError);
    }
    if (await User.findOne({ where: { email } })) {
      return fail(res, 409, 'Ya existe una cuenta con ese correo');
    }

    // El registro público siempre crea clientes; los ADMIN se asignan por bootstrap
    const customerRole = await Role.findOne({ where: { nombre: Role.CUSTOMER } });
    const user = await User.create({
      nombre,
      email,
      password: await bcrypt.hash(password, saltRounds),
      roleId: customerRole.id
    });

    const data = publicUser(user, Role.CUSTOMER);
    return ok(res, 'Cuenta creada correctamente', { token: signToken(data), user: data }, 201);
  } catch (error) {
    console.error('Error al registrar usuario:', error);
    return fail(res, 500, 'Error al registrar usuario');
  }
};

exports.login = async (req, res) => {
  try {
    const email = String(req.body?.email ?? '').trim().toLowerCase();
    const password = String(req.body?.password ?? '');

    if (!email || !password) {
      return fail(res, 400, 'Correo y contraseña son requeridos');
    }

    const user = await User.scope('withPassword').findOne({
      where: { email },
      include: [{ model: Role, as: 'role' }]
    });

    // Mismo mensaje si falla el correo o la contraseña: no revela qué cuentas existen
    if (!user || !(await bcrypt.compare(password, user.password))) {
      return fail(res, 401, 'Correo o contraseña incorrectos');
    }

    const data = publicUser(user, user.role.nombre);
    return ok(res, 'Sesión iniciada', { token: signToken(data), user: data });
  } catch (error) {
    console.error('Error al iniciar sesión:', error);
    return fail(res, 500, 'Error al iniciar sesión');
  }
};

exports.me = async (req, res) => {
  try {
    const user = await User.findByPk(req.user.id, { include: [{ model: Role, as: 'role' }] });
    if (!user) {
      return fail(res, 401, 'La cuenta ya no existe');
    }
    return ok(res, 'Usuario autenticado', publicUser(user, user.role.nombre));
  } catch (error) {
    console.error('Error al obtener usuario:', error);
    return fail(res, 500, 'Error al obtener usuario');
  }
};
