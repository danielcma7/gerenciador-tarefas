import { createContext, useReducer } from 'react';

export const TarefasContext = createContext();

const estadoInicial = {
  tarefas: [],
  filtro: 'todas'
};

function reducer(state, action) {
  switch (action.type) {
    case 'ADICIONAR':
      return {
        ...state,
        tarefas: [
          ...state.tarefas,
          { id: Date.now(), nome: action.nome, concluida: false }
        ]
      };

    case 'MARCAR':
      return {
        ...state,
        tarefas: state.tarefas.map(t =>
          t.id === action.id ? { ...t, concluida: !t.concluida } : t
        )
      };

    case 'FILTRAR':
      return { ...state, filtro: action.filtro };

    default:
      return state;
  }
}

export function TarefasProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, estadoInicial);

  return (
    <TarefasContext.Provider value={{ state, dispatch }}>
      {children}
    </TarefasContext.Provider>
  );
}
