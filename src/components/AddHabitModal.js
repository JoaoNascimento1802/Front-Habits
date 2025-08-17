import React, { useState } from 'react';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css'; // Estilo padrão do calendário
import { createHabit } from '../services/api';

function AddHabitModal({ onClose, onHabitCreated }) {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [dates, setDates] = useState([]);

    // Função para lidar com a seleção de múltiplas datas
    const handleDateChange = (date) => {
        const dateString = date.toDateString();
        const dateIndex = dates.findIndex(d => d.toDateString() === dateString);

        if (dateIndex > -1) {
            // Remove a data se já estiver selecionada
            setDates(dates.filter((_, index) => index !== dateIndex));
        } else {
            // Adiciona a data
            setDates([...dates, date]);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!title || dates.length === 0) {
            alert('Por favor, preencha o título e selecione pelo menos uma data.');
            return;
        }
        try {
            await createHabit({ title, description, dates });
            onHabitCreated(); // Função para atualizar a lista de tarefas
            onClose(); // Fecha o modal
        } catch (error) {
            console.error('Erro ao criar hábito:', error);
            alert('Não foi possível criar o hábito.');
        }
    };
    
    // Função para formatar as datas selecionadas no calendário
    const tileClassName = ({ date, view }) => {
        if (view === 'month' && dates.find(d => d.toDateString() === date.toDateString())) {
            return 'selected-date';
        }
        return null;
    };


    return (
        <div className="modal-overlay">
            <div className="modal-content">
                <h2>Criar Novo Hábito</h2>
                <form onSubmit={handleSubmit}>
                    <input
                        type="text"
                        placeholder="Título do Hábito (ex: Ler um livro)"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        required
                    />
                    <textarea
                        placeholder="Descrição (opcional)"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                    />
                    <p>Selecione os dias para este hábito:</p>
                    <div className="calendar-container">
                        <Calendar
                            onChange={handleDateChange}
                            value={null} // Limpa a seleção visual padrão
                            tileClassName={tileClassName}
                        />
                    </div>
                    <div className="modal-actions">
                        <button type="submit" className="button-primary">Criar Hábito</button>
                        <button type="button" onClick={onClose}>Cancelar</button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default AddHabitModal;