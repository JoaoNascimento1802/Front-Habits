import React, { useState, useEffect, useCallback } from 'react';
import Calendar from 'react-calendar';
import TaskItem from './TaskItem';
import AddHabitModal from './AddHabitModal';
import { getTasksByDate } from '../services/api';

function HabitDashboard() {
    const [selectedDate, setSelectedDate] = useState(new Date());
    const [tasks, setTasks] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const fetchTasks = useCallback(async () => {
        setIsLoading(true);
        try {
            const response = await getTasksByDate(selectedDate);
            const sortedTasks = response.data.sort((a, b) => {
                const statusOrder = { 'EM_ANDAMENTO': 1, 'NAO_INICIADA': 2, 'CONCLUIDA': 3 };
                return statusOrder[a.status] - statusOrder[b.status];
            });
            setTasks(sortedTasks);
        } catch (error) {
            console.error("Erro ao buscar tarefas:", error);
            setTasks([]);
        } finally {
            setIsLoading(false);
        }
    }, [selectedDate]);

    useEffect(() => {
        fetchTasks();
    }, [fetchTasks]);

    return (
        <div className="dashboard-container">
            <header className="dashboard-header">
                <h1>Painel de Hábitos</h1>
                <button className="button-primary" onClick={() => setIsModalOpen(true)}>
                    + Novo Hábito
                </button>
            </header>

            <main className="dashboard-main">
                <div className="calendar-view">
                    <h2>Selecione uma Data</h2>
                    <Calendar
                        onChange={setSelectedDate}
                        value={selectedDate}
                    />
                </div>
                <div className="tasks-view">
                     <h2>Tarefas para {selectedDate.toLocaleDateString('pt-BR')}</h2>
                    <div className="tasks-list">
                        {isLoading ? (
                            <p>Carregando...</p>
                        ) : tasks.length > 0 ? (
                            tasks.map(task => (
                                <TaskItem key={task.id} task={task} onTaskUpdate={fetchTasks} />
                            ))
                        ) : (
                            <p className="no-tasks-message">Nenhuma tarefa para este dia. Que tal adicionar uma?</p>
                        )}
                    </div>
                </div>
            </main>

            {isModalOpen && (
                <AddHabitModal 
                    onClose={() => setIsModalOpen(false)} 
                    onHabitCreated={fetchTasks} 
                />
            )}
        </div>
    );
}

export default HabitDashboard;