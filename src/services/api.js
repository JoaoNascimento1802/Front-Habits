import axios from 'axios';

// A URL base agora inclui o caminho /api/habits que estava faltando.
const API_URL = 'https://habits-java.onrender.com/api/habits';

const api = axios.create({
    baseURL: API_URL,
});


export const getTasksByDate = (date) => {
    const formattedDate = date.toISOString().split('T')[0];
    return api.get(`/tasks/by-date?date=${formattedDate}`);
};

export const createHabit = (habitData) => {
    const formattedDates = habitData.dates.map(date => date.toISOString().split('T')[0]);
    const payload = {
        title: habitData.title,
        description: habitData.description,
        dates: formattedDates,
    };
    return api.post('', payload);
};

export const updateTaskStatus = (taskId, status) => {
    return api.put(`/tasks/${taskId}/status?status=${status}`);
};

export const deleteTask = (taskId) => {
    return api.delete(`/tasks/${taskId}`);
};

export const deleteHabit = (habitId) => {
    return api.delete(`/${habitId}`);
};