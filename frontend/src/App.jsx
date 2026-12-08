import { useState } from 'react';
import Login from './Login';
import Patients from './Patients';

function App() {
  // a função dentro do useState roda só na primeira vez:
  // se já existe um usuário salvo no navegador, continua logado depois de recarregar
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('user');
    return saved ? JSON.parse(saved) : null;
  });

  function handleLogin(data) {
    localStorage.setItem('token', data.token);
    localStorage.setItem('user', JSON.stringify(data.user));
    setUser(data.user);
  }

  function handleLogout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  }

  // sem usuário: tela de login; com usuário: tela de pacientes
  if (!user) {
    return <Login onLogin={handleLogin} />;
  }

  return <Patients user={user} onLogout={handleLogout} />;
}

export default App;