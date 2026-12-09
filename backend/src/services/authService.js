const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const userRepository = require('../repositories/userRepository');
const AppError = require('../utils/AppError');

const SALT_ROUNDS = 12;

function generateToken(user) {
    return jwt.sign(
      { sub: String(user.id), role: user.role },
      process.env.JWT_SECRET,
      {
        algorithm: 'HS256',
        expiresIn: process.env.JWT_EXPIRES_IN || '1h',
      }
    );
  }

async function register({ name, email, password }) {
  if (!name || !email || !password) {
    throw new AppError('Nome, email e senha são obrigatórios.', 400, 'VALIDATION_ERROR');
  }
  if (password.length < 8 || password.length > 72) {
    throw new AppError('A senha deve ter entre 8 e 72 caracteres', 400, 'VALIDATION_ERROR');
  }

  const normalizedEmail = email.trim().toLowerCase();

  if (await userRepository.findByEmail(normalizedEmail)) {
    throw new AppError('Email já cadastrado', 409, 'EMAIL_IN_USE');
  }

  const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);
  const id = await userRepository.create({
    name: name.trim(),
    email: normalizedEmail,
    passwordHash,
  });

  return { id, name: name.trim(), email: normalizedEmail };
}

async function login({ email, password }) {
  if (!email || !password) {
    throw new AppError('Email e senha são obrigatórios', 400, 'VALIDATION_ERROR');
  }

  const user = await userRepository.findByEmail(email.trim().toLowerCase());
  const passwordOk = user && (await bcrypt.compare(password, user.password_hash));

  // Mesma mensagem para e-mail inexistente e senha errada
  if (!passwordOk) {
    throw new AppError('Credenciais inválidas.', 401, 'INVALID_CREDENTIALS');
  }

  return {
    token: generateToken(user),
    user: { id: user.id, name: user.name, email: user.email, role: user.role },
  };
}

module.exports = { register, login };