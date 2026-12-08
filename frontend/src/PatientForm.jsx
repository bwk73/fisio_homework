import { useState } from 'react';
import { request } from './api';

// patient: o paciente a editar, ou null para cadastrar um novo
// onSaved: chamada quando salva com sucesso; onCancel: chamada ao cancelar
function PatientForm({ patient, onSaved, onCancel, onLogout }) {
  const isEditing = patient !== null;

// quando edita, os campos já começam preenchidos com os dados do paciente
  const [name, setName] = useState(patient ? patient.name : '');
  const [email, setEmail] = useState(patient ? patient.email : '');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (isEditing) {
        // PUT /patients/:id altera nome e e-mail
        await request(`/patients/${patient.id}`, {
          method: 'PUT',
          body: JSON.stringify({ name, email }),
        });
        onSaved('Paciente atualizado com sucesso.');
      } else {
        // POST /patients cadastra, com a senha inicial
        await request('/patients', {
          method: 'POST',
          body: JSON.stringify({ name, email, password }),
        });
        onSaved('Paciente cadastrado com sucesso.');
      }
    } catch (err) {
      if (err.status === 401) {
        onLogout(); // token inválido ou vencido: volta para o login
        return;
      }
      setError(err.message); // ex.: "Email já cadastrado"
      setLoading(false);
    }
  }

  return (
    <div className="card mb-4">
      <div className="card-body">
        <h2 className="h5 mb-3">{isEditing ? 'Editar paciente' : 'Novo paciente'}</h2>

        <form onSubmit={handleSubmit}>
          {error && <div className="alert alert-danger">{error}</div>}

          <div className="mb-3">
            <label className="form-label">Nome</label>
            <input
              type="text"
              className="form-control"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">E-mail</label>
            <input
              type="email"
              className="form-control"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          {/* a senha só aparece ao cadastrar; a edição não altera senha */}
          {!isEditing && (
            <div className="mb-3">
              <label className="form-label">Senha inicial (mínimo 8 caracteres)</label>
              <input
                type="password"
                className="form-control"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                minLength={8}
                maxLength={72}
                required
              />
            </div>
          )}

          <button type="submit" className="btn btn-primary me-2" disabled={loading}>
            {loading ? 'Salvando...' : 'Salvar'}
          </button>
          <button type="button" className="btn btn-outline-secondary" onClick={onCancel}>
            Cancelar
          </button>
        </form>
      </div>
    </div>
  );
}

export default PatientForm;