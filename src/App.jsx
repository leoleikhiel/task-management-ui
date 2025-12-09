import { useAuth } from './contexts/AuthContext';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import AllTasks from './pages/AllTasks';
import Calendar from './pages/Calendar';
import Overdue from './pages/Overdue';
import Layout from './components/Layout';
import { Routes, Route, Navigate } from 'react-router-dom';

function App() {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <>
        {isAuthenticated ? (
            <Layout>
                <Routes>
                    <Route path='/dashboard' element={<Dashboard />} />
                    <Route path='/tasks' element={<AllTasks />} />
                    <Route path='/calendar' element={<Calendar />} />
                    <Route path='/overdue' element={<Overdue />} />
                    <Route path='/' element={<Navigate to="/dashboard" replace />} />
                    <Route path='*' element={<Navigate to="/dashboard" replace />} />
                </Routes>
            </Layout>
        ) : (
            <Routes>
                <Route path='*' element={<Login />} />
            </Routes>
        )}
    </>
  );
}

export default App;