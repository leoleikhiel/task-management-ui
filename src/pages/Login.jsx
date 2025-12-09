import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import {
    Container,
    Paper,
    TextField,
    Button,
    Typography,
    Alert,
    Box
} from '@mui/material';

function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const { login } = useAuth();

    const handleSubmit = async (e) => {
        e.preventDefault();

        if(!email || !password) {
            setError('Please fill in all fields');
            return;
        }

        setError('');
        setLoading(true);

        const result = await login(email, password);

        setLoading(false);

        if(result.success) {
            console.log('Login successful!');
        } else {
            setError(result.error);
        }
    };

    return (
        <Container maxWidth="sm" sx={{ mt: 8 }}>
            <Paper elevation={3} sx={{ p: 4 }}>
                {/* Header */}
                <Typography variant="h4" component="h1" gutterBottom align='center'>
                    Task Management
                </Typography>
                <Typography variant='h6' gutterBottom align='center' color='test.secondary'>
                    Sign In
                </Typography>

                {/* Error Alert */}
                {error && (
                    <Alert severity='error' sx={{ mb: 2 }} onClose={() => setError('')}>
                        {error}
                    </Alert>
                )}

                {/* Form */}
                <Box component="form" onSubmit={handleSubmit} noValidate>
                    <TextField 
                        fullWidth
                        label="Email"
                        type='email'
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        margin='normal'
                        required
                        autoFocus
                        disabled={loading}
                    />

                    <TextField
                        fullWidth
                        label="Password"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        margin="normal"
                        required
                        disabled={loading}
                    />

                    <Button
                    type="submit"
                    fullWidth
                    variant="contained"
                    size="large"
                    sx={{ mt: 3, mb: 2 }}
                    disabled={loading}
                    >
                        {loading ? 'Signing in...' : 'Sign In'}
                    </Button>
                </Box>

                {/* Quick login buttons for testing */}
                <Box sx={{ mt: 2, display: 'flex', gap: 1 }}>
                    <Button
                        fullWidth
                        variant="outlined"
                        size="small"
                        disabled={loading}
                        onClick={() => {
                        setEmail('john.doe@example.com');
                        setPassword('Password123!');
                        }}
                    >
                        Fill John's Credentials
                    </Button>
                    <Button
                        fullWidth
                        variant="outlined"
                        size="small"
                        disabled={loading}
                        onClick={() => {
                        setEmail('jane.smith@example.com');
                        setPassword('Password456!');
                        }}
                    >
                        Fill Jane's Credentials
                    </Button>
                </Box>
            </Paper>
        </Container>
    );
}

export default Login;