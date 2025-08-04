import React, { useState, useEffect } from 'react';
import { register, login, loginWithGoogle, observeAuthState } from '../utils/auth';
import { Button, TextField, Typography, Box } from '@mui/material';

const LoginRegisterPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [user, setUser] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = observeAuthState(setUser);
    return () => unsubscribe();
  }, []);

  const handleRegister = async () => {
    setError(null);
    try {
      await register(email, password);
    } catch (err: any) {
      setError(err.message);
    }
  };

  const handleLogin = async () => {
    setError(null);
    try {
      await login(email, password);
    } catch (err: any) {
      setError(err.message);
    }
  };

  const handleGoogleLogin = async () => {
    setError(null);
    try {
      await loginWithGoogle();
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <Box sx={{ maxWidth: 400, mx: 'auto', mt: 8, p: 3, boxShadow: 3, borderRadius: 2 }}>
      <Typography variant="h5" gutterBottom>Login / Register</Typography>
      {user ? (
        <Typography color="primary">Logged in as: {user.email}</Typography>
      ) : (
        <>
          <TextField
            label="Email"
            type="email"
            fullWidth
            margin="normal"
            value={email}
            onChange={e => setEmail(e.target.value)}
          />
          <TextField
            label="Password"
            type="password"
            fullWidth
            margin="normal"
            value={password}
            onChange={e => setPassword(e.target.value)}
          />
          <Button variant="contained" color="primary" fullWidth sx={{ mt: 2 }} onClick={handleLogin}>
            Login
          </Button>
          <Button variant="outlined" color="primary" fullWidth sx={{ mt: 1 }} onClick={handleRegister}>
            Register
          </Button>
          <Button variant="contained" color="secondary" fullWidth sx={{ mt: 2 }} onClick={handleGoogleLogin}>
            Login with Google
          </Button>
        </>
      )}
      {error && <Typography color="error" sx={{ mt: 2 }}>{error}</Typography>}
    </Box>
  );
};

export default LoginRegisterPage;
