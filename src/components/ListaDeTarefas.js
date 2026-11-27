import { useContext } from 'react';
import { TarefasContext } from '../context/TarefasContext';
import Tarefa from './Tarefa';

function ListaDeTarefas() {
  const { state } = useContext(TarefasContext);

  const lista = state.tarefas.filter(t => {
    if (state.filtro === 'concluidas') return t.concluida;
    if (state.filtro === 'pendentes') return !t.concluida;
    return true;
  });

  if (lista.length === 0) return <p>Nenhuma tarefa.</p>;

  return (
    <ul>
      {lista.map(t => <Tarefa key={t.id} tarefa={t} />)}
    </ul>
  );
}

export default ListaDeTarefas;
