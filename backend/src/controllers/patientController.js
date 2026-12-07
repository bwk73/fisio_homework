const patientService = require('../services/patientService');

async function create(req, res) {
  const patient = await patientService.createPatient(req.user.id, req.body);
  res.status(201).json(patient);
}

async function list(req, res) {
  const patients = await patientService.listPatients(req.user.id);
  res.json(patients);
}

async function getOne(req, res) {
  const patient = await patientService.getPatient(req.user.id, req.params.id);
  res.json(patient);
}

async function update(req, res) {
  const patient = await patientService.updatePatient(req.user.id, req.params.id, req.body);
  res.json(patient);
}

async function remove(req, res) {
  await patientService.deletePatient(req.user.id, req.params.id);
  res.json({ message: 'Paciente excluído com sucesso.' });
}

module.exports = { create, list, getOne, update, remove };

/*Cada função recebe a requisição, chama o service passando req.user.id
 (o id do fisio vindo do token) e devolve o resultado. Não há try/catch
  porque o Express 5 já envia erros de funções async para o seu errorHandler.*/