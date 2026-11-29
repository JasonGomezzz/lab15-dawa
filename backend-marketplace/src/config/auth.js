require('dotenv').config({ quiet: true });

if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) {
  throw new Error('JWT_SECRET no está definido o es muy corto (mínimo 32 caracteres). Revisa tu .env');
}

module.exports = {
  jwtSecret: process.env.JWT_SECRET,
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '8h',
  saltRounds: 10
};
