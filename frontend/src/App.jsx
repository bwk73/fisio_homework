import { useState } from 'react';
import Login from './Login';
import Patients from './Patients';
import Exercises from './Exercises';

function App() {
  // a função dentro do useState roda só na primeira vez:
  // se já existe um usuário salvo no navegador, continua logado depois de recarregar
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('user');
    return saved ? JSON.parse(saved) : null;
  });

  // qual tela está aberta: 'patients' ou 'exercises' (sem react-router, um estado troca a tela)
  const [screen, setScreen] = useState('patients');

  function handleLogin(data) {
    localStorage.setItem('token', data.token);
    localStorage.setItem('user', JSON.stringify(data.user));
    setUser(data.user);
  }

  function handleLogout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setScreen('patients'); // no próximo login começa de novo na tela de pacientes
    setUser(null);
  }

  // sem usuário: tela de login
  if (!user) {
    return <Login onLogin={handleLogin} />;
  }

  // com usuário: barra de navegação + a tela escolhida
  return (
    <>
      <div className="container pt-3 d-flex align-items-center gap-2">
        <button
          className={screen === 'patients' ? 'btn btn-primary' : 'btn btn-outline-primary'}
          onClick={() => setScreen('patients')}
        >
          Pacientes
        </button>
        <button
          className={screen === 'exercises' ? 'btn btn-primary' : 'btn btn-outline-primary'}
          onClick={() => setScreen('exercises')}
        >
          Exercícios
        </button>
        {screen === 'exercises' && (
          <button className="btn btn-outline-secondary ms-auto" onClick={handleLogout}>
            Sair
          </button>
        )}
      </div>

      {screen === 'patients' && <Patients user={user} onLogout={handleLogout} />}
      {screen === 'exercises' && <Exercises />}
    </>
  );
}

export default App;