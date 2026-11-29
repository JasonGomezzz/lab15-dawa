const bcrypt = require('bcryptjs');
const { Role, User } = require('../models');
const { saltRounds } = require('../config/auth');
const { passwordError, isEmail } = require('./validators');

// Crea los roles base y el administrador inicial (datos desde variables de entorno)
module.exports = async function bootstrap() {
  for (const nombre of [Role.ADMIN, Role.CUSTOMER]) {
    await Role.findOrCreate({ where: { nombre } });
  }

  const { ADMIN_NOMBRE, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;
  if (!ADMIN_EMAIL || !ADMIN_PASSWORD) {
    console.warn('ADMIN_EMAIL / ADMIN_PASSWORD no definidos: no se creó el administrador');
    return;
  }
  if (!isEmail(ADMIN_EMAIL) || passwordError(ADMIN_PASSWORD)) {
    throw new Error('ADMIN_EMAIL o ADMIN_PASSWORD no son válidos');
  }

  const adminRole = await Role.findOne({ where: { nombre: Role.ADMIN } });
  const email = ADMIN_EMAIL.toLowerCase();
  const existing = await User.findOne({ where: { email } });

  if (!existing) {
    await User.create({
      nombre: ADMIN_NOMBRE || 'Administrador',
      email,
      password: await bcrypt.hash(ADMIN_PASSWORD, saltRounds),
      roleId: adminRole.id
    });
    console.log(`Administrador creado: ${email}`);
  } else if (existing.roleId !== adminRole.id) {
    await existing.update({ roleId: adminRole.id });
  }
};
