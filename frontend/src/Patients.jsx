import { useState, useEffect } from 'react';
import { request } from './api';
import PatientForm from './PatientForm';

function Patients({ user, onLogout }) {
  const [patients, setPatients] = useState([]);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(true);

  // showForm: o formulário está visível?
  // editingPatient: null = cadastrando um novo; objeto = editando aquele paciente
  const [showForm, setShowForm] = useState(false);
  const [editingPatient, setEditingPatient] = useState(null);

  // quando este número muda, o useEffect roda de novo e a lista é recarregada
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    async function loadPatients() {
      try {
        const data = await request('/patients');
        setPatients(data);
        setError('');
      } catch (err) {
        // 401 = token inválido ou vencido: volta para o login
        if (err.status === 401) {
          onLogout();
          return;
        }
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadPatients();
  }, [reloadKey]);

  function reloadList() {
    setReloadKey((current) => current + 1);
  }

  function openNewForm() {
    setEditingPatient(null);
    setShowForm(true);
    setMessage('');
    setError('');
  }

  function openEditForm(patient) {
    setEditingPatient(patient);
    setShowForm(true);
    setMessage('');
    setError('');
  }

  function closeForm() {
    setShowForm(false);
    setEditingPatient(null);
  }

  // chamada pelo formulário quando salva com sucesso
  function handleSaved(text) {
    closeForm();
    setMessage(text);
    reloadList();
  }

  async function handleDelete(patient) {
    // window.confirm abre uma caixa "OK / Cancelar" do navegador
    if (!window.confirm(`Excluir o paciente ${patient.name}?`)) {
      return;
    }

    setMessage('');
    setError('');

    try {
      const data = await request(`/patients/${patient.id}`, { method: 'DELETE' });
      setMessage(data.message); // "Paciente excluído com sucesso."
      reloadList();
    } catch (err) {
      if (err.status === 401) {
        onLogout();
        return;
      }
      setError(err.message);
    }
  }

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1 className="h3 mb-0">Meus pacientes</h1>
        <div>
          <span className="me-3">Olá, {user.name}</span>
          <button className="btn btn-outline-secondary btn-sm" onClick={onLogout}>
            Sair
          </button>
        </div>
      </div>

      {message && <div className="alert alert-success">{message}</div>}
      {error && <div className="alert alert-danger">{error}</div>}

      {showForm ? (
        <PatientForm
          key={editingPatient ? editingPatient.id : 'novo'}
          patient={editingPatient}
          onSaved={handleSaved}
          onCancel={closeForm}
          onLogout={onLogout}
        />
      ) : (
        <button className="btn btn-primary mb-3" onClick={openNewForm}>
          Novo paciente
        </button>
      )}

      {loading && <p>Carregando...</p>}

      {!loading && !error && patients.length === 0 && (
        <p>Nenhum paciente cadastrado.</p>
      )}

      {!loading && patients.length > 0 && (
        <table className="table table-striped">
          <thead>
            <tr>
              <th>Nome</th>
              <th>E-mail</th>
              <th>Cadastrado em</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {patients.map((patient) => (
              <tr key={patient.id}>
                <td>{patient.name}</td>
                <td>{patient.email}</td>
                <td>{new Date(patient.created_at).toLocaleDateString('pt-BR')}</td>
                <td>
                  <button
                    className="btn btn-sm btn-outline-primary me-2"
                    onClick={() => openEditForm(patient)}
                  >
                    Editar
                  </button>
                  <button
                    className="btn btn-sm btn-outline-danger"
                    onClick={() => handleDelete(patient)}
                  >
                    Excluir
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default Patients;