import { useContext } from 'react';
import { TarefasContext } from '../context/TarefasContext';

function Tarefa({ tarefa }) {
  const { dispatch } = useContext(TarefasContext);

  return (
    <li className={tarefa.concluida ? 'feita' : ''}>
      <label>
        <input
          type="checkbox"
          checked={tarefa.concluida}
          onChange={() => dispatch({ type: 'MARCAR', id: tarefa.id })}
        />
        {tarefa.nome}
      </label>
    </li>
  );
}

export default Tarefa;
