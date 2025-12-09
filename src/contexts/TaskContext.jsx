import { createContext, useContext, useState } from 'react';

const TaskContext = createContext(null);

export const TaskProvider = ({ children }) => {
    const [refreshTrigger, setRefreshTrigger] = useState(0);
    const [successMessage, setSuccessMessage] = useState('');

    const triggerRefresh = (message = '') => {
        setRefreshTrigger(prev => prev + 1);
        setSuccessMessage(message);
    };

    const clearMessage = () => {
        setSuccessMessage('');
    };

    return (
        <TaskContext.Provider value={{ refreshTrigger, triggerRefresh, successMessage, clearMessage }}>
            {children}
        </TaskContext.Provider>
    );
};

export const useTaskContext = () => {
    const context = useContext(TaskContext);
    if(!context) {
        throw new Error('useContext must be used within TaskProvider');
    }
    return context;
};