import React from 'react';
import { updateTaskStatus, deleteTask } from '../services/api';

// Ícone de lixeira em SVG para não precisar de bibliotecas externas
const TrashIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="3 6 5 6 21 6"></polyline>
        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
        <line x1="10" y1="11" x2="10" y2="17"></line>
        <line x1="14" y1="11" x2="14" y2="17"></line>
    </svg>
);

function TaskItem({ task, onTaskUpdate }) {

    const handleStatusChange = async (e) => {
        const newStatus = e.target.value;
        try {
            await updateTaskStatus(task.id, newStatus);
            onTaskUpdate(); // Avisa o componente pai para recarregar a lista
        } catch (error) {
            console.error('Erro ao atualizar status:', error);
            alert('Não foi possível atualizar o status.');
        }
    };

    const handleDelete = async () => {
        // Pede confirmação antes de deletar
        if (window.confirm(`Tem certeza que deseja excluir a tarefa "${task.habit.title}"?`)) {
            try {
                await deleteTask(task.id);
                onTaskUpdate(); // Recarrega a lista
            } catch (error) {
                console.error('Erro ao excluir tarefa:', error);
                alert('Não foi possível excluir a tarefa.');
            }
        }
    };

    // O DTO agora garante que task.habit sempre exista com os dados necessários
    const { habit, status } = task;
    const statusClass = `status-${status.toLowerCase().replace('_', '-')}`;

    return (
        <div className={`task-card ${statusClass}`}>
            <div className="card-header">
                <h3>{habit.title}</h3>
            </div>
            
            {habit.description && (
                <p className="card-description">{habit.description}</p>
            )}

            <div className="card-footer">
                <select value={status} onChange={handleStatusChange}>
                    <option value="NAO_INICIADA">Não Iniciada</option>
                    <option value="EM_ANDAMENTO">Em Andamento</option>
                    <option value="CONCLUIDA">Concluída</option>
                </select>
                <button className="delete-button" onClick={handleDelete} title="Excluir tarefa">
                    <TrashIcon />
                </button>
            </div>
        </div>
    );
}

export default TaskItem;