// COMUNICAÇÃO FRONTEND/BACKEND com fetch() para fazer requisições HTTP

// endereço do backend (por enquanto, o que roda no seu computador)
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

// faz uma requisição ao backend e devolve os dados já convertidos de JSON
export async function request(path, options = {}) {
  // o token foi guardado no navegador quando o usuário fez login
  const token = localStorage.getItem('token');

  const headers = { 'Content-Type': 'application/json' };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  let response;
  try {
    response = await fetch(`${API_URL}${path}`, { ...options, headers });
  } catch {
    // cai aqui quando o backend está desligado ou inacessível
    throw new Error('Não foi possível conectar ao servidor.');
  }

  const data = await response.json();

  // response.ok é false para status 400, 401, 404, 409 etc.
  if (!response.ok) {
    const error = new Error(data.message);
    error.status = response.status;
    throw error;
  }

  return data;
}