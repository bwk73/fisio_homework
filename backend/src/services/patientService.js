const bcrypt = require('bcryptjs');
const userRepository = require('../repositories/userRepository');
const AppError = require('../utils/AppError');

// cria paciente vinculado a um fisioterapeuta (physioId)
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

// lista pacientes de um fisioterapeuta
async function listPatients(physioId) {
  return userRepository.findPatientsByPhysio(physioId);
}

// busca paciente pelo id, mas só se for vinculado ao fisioterapeuta (physioId)
async function getPatient(physioId, id) {
  const patient = await userRepository.findPatientByIdAndPhysio(Number(id), physioId);
  if (!patient) {
    throw new AppError('Paciente não encontrado.', 404, 'NOT_FOUND');
  }
  return patient;
}

// altera nome e email de um paciente, mas só se for vinculado ao fisioterapeuta (physioId)
async function updatePatient(physioId, id, { name, email }) {
  // 404 se o paciente não existir ou não for deste fisio
  await getPatient(physioId, id);

  if (!name || !email) {
    throw new AppError('Nome e email são obrigatórios.', 400, 'VALIDATION_ERROR');
  }

  const normalizedEmail = email.trim().toLowerCase();

  // o email pode já ser do próprio paciente; só dá erro se for de OUTRO usuário
  const existing = await userRepository.findByEmail(normalizedEmail);
  if (existing && existing.id !== Number(id)) {
    throw new AppError('Email já cadastrado', 409, 'EMAIL_IN_USE');
  }

  await userRepository.updatePatient({
    id: Number(id),
    physioId,
    name: name.trim(),
    email: normalizedEmail,
  });

  return getPatient(physioId, id);
}

// deleta paciente, mas só se for vinculado ao fisioterapeuta (physioId)
async function deletePatient(physioId, id) {
  // 404 se o paciente não existir ou não for deste fisio
  await getPatient(physioId, id);
  await userRepository.deletePatient(Number(id), physioId);
}

module.exports = { createPatient, listPatients, getPatient, updatePatient, deletePatient };