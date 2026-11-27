import { useContext } from 'react';
import { TarefasContext } from '../context/TarefasContext';
import Tarefa from './Tarefa';

function ListaDeTarefas() {
  const { state } = useContext(TarefasContext);
  const { tarefas, filtro } = state;

  const lista = tarefas.filter(t => {
    if (filtro === 'concluidas') return t.concluida;
    if (filtro === 'pendentes') return !t.concluida;
    return true;
  });

  if (lista.length === 0) {
    return <p className="vazio">Nenhuma tarefa por aqui.</p>;
  }

  return (
    <ul className="lista">
      {lista.map(tarefa => (
        <Tarefa key={tarefa.id} tarefa={tarefa} />
      ))}
    </ul>
  );
}

export default ListaDeTarefas;
