import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import {
    Container,
    Paper,
    TextField,
    Button,
    Typography,
    Alert,
    Box,
    Divider,
    Chip
} from '@mui/material';
import { GoogleLogin } from '@react-oauth/google';
import axios from 'axios';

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

    const handleGoogleSuccess = async (credentialResponse) => {
        try {
            setLoading(true);
            setError('');

            const response = await axios.post('https://localhost:7081/api/auth/google', {
                idToken: credentialResponse.credential
            });

            const { token, user } = response.data;

            localStorage.setItem('token', token);
            localStorage.setItem('user', JSON.stringify(user));

            axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;

            window.location.reload();
        } catch (err) {
            console.error('Google sign-in error:', err);
            setError(err.response?.data?.message || 'Google Sign-In Failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const handleGoogleError = () => {
        setError('Google sign-in was cancelled or failed.');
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

                    <Divider sx={{ my: 2 }}>
                        <Typography variant='body2' color='text.secondary'>
                            OR
                        </Typography>
                    </Divider>

                    <Box>
                        <GoogleLogin
                            onSuccess={handleGoogleSuccess}
                            onError={handleGoogleError}
                            useOneTap={false}
                            text='signin-with'
                            shape='rectangular'
                            size='large'
                            width='100%'
                        />
                    </Box>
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