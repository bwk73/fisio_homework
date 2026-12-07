const bcrypt = require('bcryptjs');
const userRepository = require('../repositories/userRepository');
const AppError = require('../utils/AppError');

async function createPatient(physioId, { name, email, password }) {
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

  const passwordHash = await bcrypt.hash(password, 12);
  const id = await userRepository.createPatient({
    name: name.trim(),
    email: normalizedEmail,
    passwordHash,
    physioId,
  });

  return { id, name: name.trim(), email: normalizedEmail };
}

async function listPatients(physioId) {
  return userRepository.findPatientsByPhysio(physioId);
}

async function getPatient(physioId, id) {
  const patient = await userRepository.findPatientByIdAndPhysio(Number(id), physioId);
  if (!patient) {
    throw new AppError('Paciente não encontrado.', 404, 'NOT_FOUND');
  }
  return patient;
}

module.exports = { createPatient, listPatients, getPatient };