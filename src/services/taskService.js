import api from './api';

export const taskService = {
    async getTasks() {
        const response = await api.get('/tasks');
        return response.data;
    },
    async getTodayTasks() {
        const response = await api.get('/tasks/today');
        return response.data;
    },
    async createTask(taskData) {
        const response = await api.post('/tasks', taskData);
        return response.data;
    },
    async updateTask(id, taskData) {
        const response = await api.put(`/tasks/${id}`, taskData);
        return response.data;
    },
    async deleteTask(id) {
        await api.delete(`/tasks/${id}`);
    }
};