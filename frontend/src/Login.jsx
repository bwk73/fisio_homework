import { useState } from 'react';
import { request } from './api';

// onLogin é uma função que o App.jsx entrega; chamamos quando o login dá certo
function Login({ onLogin }) {
  // cada useState guarda um valor que, ao mudar, redesenha a tela
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault(); // impede o formulário de recarregar a página
    setError('');
    setLoading(true);

    try {
      const data = await request('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      });
      onLogin(data); // data = { token, user }
    } catch (err) {
      setError(err.message); // ex.: "Credenciais inválidas."
    } finally {
      setLoading(false); // roda sempre, com sucesso ou erro
    }
  }

  return (
    <div className="container" style={{ maxWidth: '400px' }}>
      <h1 className="h3 text-center mt-5 mb-4">FisioHomework</h1>

      <form onSubmit={handleSubmit}>
        {error && <div className="alert alert-danger">{error}</div>}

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

        <div className="mb-3">
          <label className="form-label">Senha</label>
          <input
            type="password"
            className="form-control"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <button type="submit" className="btn btn-primary w-100" disabled={loading}>
          {loading ? 'Entrando...' : 'Entrar'}
        </button>
      </form>
    </div>
  );
}

export default Login;