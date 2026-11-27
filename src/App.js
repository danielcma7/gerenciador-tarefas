import { useContext, useState } from 'react';
import { TarefasContext } from './context/TarefasContext';
import ListaDeTarefas from './components/ListaDeTarefas';
import './App.css';

function App() {
  const { state, dispatch } = useContext(TarefasContext);
  const [texto, setTexto] = useState('');

  function adicionar(e) {
    e.preventDefault();
    if (texto.trim() === '') return;

    dispatch({ type: 'ADICIONAR', nome: texto.trim() });
    setTexto('');
  }

  return (
    <div className="container">
      <h1>Gerenciador de Tarefas</h1>

      <form onSubmit={adicionar} className="form-tarefa">
        <input
          type="text"
          placeholder="Digite uma tarefa..."
          value={texto}
          onChange={e => setTexto(e.target.value)}
        />
        <button type="submit">Adicionar</button>
      </form>

      <div className="filtros">
        <button
          className={state.filtro === 'todas' ? 'ativo' : ''}
          onClick={() => dispatch({ type: 'FILTRAR', filtro: 'todas' })}
        >
          Todas
        </button>
        <button
          className={state.filtro === 'concluidas' ? 'ativo' : ''}
          onClick={() => dispatch({ type: 'FILTRAR', filtro: 'concluidas' })}
        >
          Concluídas
        </button>
        <button
          className={state.filtro === 'pendentes' ? 'ativo' : ''}
          onClick={() => dispatch({ type: 'FILTRAR', filtro: 'pendentes' })}
        >
          Pendentes
        </button>
      </div>

      <ListaDeTarefas />
    </div>
  );
}

export default App;
