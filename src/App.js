import { useContext, useState } from 'react';
import { TarefasContext } from './context/TarefasContext';
import ListaDeTarefas from './components/ListaDeTarefas';
import './App.css';

const filtros = { todas: 'Todas', concluidas: 'Concluídas', pendentes: 'Pendentes' };

function App() {
  const { state, dispatch } = useContext(TarefasContext);
  const [texto, setTexto] = useState('');

  function adicionar(e) {
    e.preventDefault();
    if (!texto.trim()) return;
    dispatch({ type: 'ADICIONAR', nome: texto.trim() });
    setTexto('');
  }

  return (
    <div className="container">
      <h1>Gerenciador de Tarefas</h1>

      <form onSubmit={adicionar}>
        <input value={texto} onChange={e => setTexto(e.target.value)} placeholder="Nova tarefa" />
        <button>Adicionar</button>
      </form>

      <div className="filtros">
        {Object.entries(filtros).map(([valor, nome]) => (
          <button
            key={valor}
            className={state.filtro === valor ? 'ativo' : ''}
            onClick={() => dispatch({ type: 'FILTRAR', filtro: valor })}
          >
            {nome}
          </button>
        ))}
      </div>

      <ListaDeTarefas />
    </div>
  );
}

export default App;
