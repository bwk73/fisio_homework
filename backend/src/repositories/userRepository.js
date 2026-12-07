const pool = require('../config/database');

// busca usuário pelo email
async function findByEmail(email) {
  const [rows] = await pool.query('SELECT * FROM `user` WHERE email = ?', [email]);
  return rows[0] || null;
}

// busca usuário pelo id
async function findById(id) {
  const [rows] = await pool.query(
    'SELECT id, name, email, role, created_at FROM `user` WHERE id = ?',
    [id]
  );
  return rows[0] || null;
}

// cria um novo usuário
async function create({ name, email, passwordHash }) {
  const [result] = await pool.query(
    'INSERT INTO `user` (name, email, password_hash) VALUES (?, ?, ?)',
    [name, email, passwordHash]
  );
  return result.insertId;
}

// cria um novo usuário com role 'patient' vinculado a um fisioterapeuta (physioId)
async function createPatient({ name, email, passwordHash, physioId }) {
  const [result] = await pool.query(
    'INSERT INTO `user` ( name, email, password_hash, role, physio_id) VALUES (?, ?, ?, ?, ?)',
    [name, email, passwordHash, 'patient', physioId]
  );
  return result.insertId;
}

// lista pacientes de um fisioterapeuta
async function findPatientsByPhysio(physioId) {
  const [rows] = await pool.query(
    'SELECT id, name, email, created_at FROM `user` WHERE physio_id = ? AND role = ? ORDER BY name',
    [physioId, 'patient']
  );
  return rows;
}

// busca paciente pelo id, mas só se for vinculado ao fisioterapeuta (physioId)
async function findPatientByIdAndPhysio(id, physioId) {
  const [rows] = await pool.query(
    'SELECT id, name, email, created_at FROM `user` WHERE id = ? AND physio_id = ? AND role = ?',
    [id, physioId, 'patient']
  );
  return rows[0] || null;
}

// altera nome e email de um paciente, mas só se for vinculado ao fisioterapeuta (physioId)
async function updatePatient({ id, physioId, name, email }) {
  await pool.query(
    'UPDATE `user` SET name = ?, email = ? WHERE id = ? AND physio_id = ? AND role = ?',
    [name, email, id, physioId, 'patient']
  );
}

// exclui um paciente, mas só se for vinculado ao fisioterapeuta (physioId)
async function deletePatient(id, physioId) {
  await pool.query(
    'DELETE FROM `user` WHERE id = ? AND physio_id = ? AND role = ?',
    [id, physioId, 'patient']
  );
}

module.exports = {
  findByEmail,
  findById,
  create,
  createPatient,
  findPatientsByPhysio,
  findPatientByIdAndPhysio,
  updatePatient,
  deletePatient,
};