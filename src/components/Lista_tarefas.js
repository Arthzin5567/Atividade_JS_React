import React, { useState } from "react";
import './Lista_tarefas.css';

function Lista() {
    const [lista, setLista] = useState([]);
    const [tarefa, setTarefa] = useState('');

    const adicionarTarefa = (e) => {
        e.preventDefault();

        if (tarefa.trim() === '') {
            return;
        }

        setLista([...lista, {texto: tarefa, concluida: false}]);
        setTarefa('');
    }

    const removerTarefa = (indexRemover) => {
        setLista(lista.filter((_, index) => index !== indexRemover));
    }

    const alterarStatusTarefa = (indexAlterar) => {
        setLista(lista.map((item, index) => {
            if (index === indexAlterar) {
                return {
                    ...item,
                    concluida: !item.concluida
                };
            }

            return item;
        }));
    }

    return (
        <div className="tasks-card">
            <h1>Lista de tarefas</h1>
            <form onSubmit={adicionarTarefa}>
                <input
                    type="text"
                    value={tarefa}
                    onChange={(e) => setTarefa(e.target.value)}
                    placeholder="Digite a tarefa"
                />
                <button type="submit">
                    Adicionar Tarefa
                </button>
            </form>

            <table className="tasks-table">
                <thead>
                    <tr>
                        <th>
                            Tarefa: 
                        </th>
                        <th>
                            Status:
                        </th>
                        <th>
                            Ações:
                        </th>
                    </tr>
                </thead>
                <tbody>
                    {lista.map((item, index) => (
                        <tr key={index}>
                            <td className={item.concluida ? 'task-done' : ''}>
                                {item.texto}
                            </td>
                            <td>
                                {item.concluida ? 'Concluída' : 'Pendente'}
                            </td>
                            <td className="task-actions">
                                <button
                                    type="button"
                                    onClick={() => alterarStatusTarefa(index)}
                                >
                                    {item.concluida ? 'Desfazer' : 'Concluir'}
                                </button>
                                <button
                                    type="button"
                                    className="remove-button"
                                    onClick={() => removerTarefa(index)}
                                >
                                    Remover
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default Lista;
