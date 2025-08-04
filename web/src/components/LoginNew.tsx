import React, { useState } from 'react';
import {
  Container,
  Paper,
  TextField,
  Button,
  Typography,
  Box,
  Alert,
  Divider,
  IconButton,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Link,
  FormControlLabel,
  Checkbox,
  Fade,
  Slide,
  useTheme,
  alpha,
} from '@mui/material';
import { Google, Facebook, Visibility, VisibilityOff, HomeOutlined } from '@mui/icons-material';
import { keyframes } from '@mui/system';
import { useAuth } from '../services/auth';
import CityRoostsLogo from './CityRoostsLogo';

interface LoginProps {
  onClose?: () => void;
  initialTab?: 'login' | 'signup';
}

// Animation keyframes
const slideInFromBottom = keyframes`
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const pulseGlow = keyframes`
  0%, 100% {
    box-shadow: 0 0 0 0 rgba(74, 144, 226, 0.4);
  }
  50% {
    box-shadow: 0 0 0 10px rgba(74, 144, 226, 0);
  }
`;

export const Login: React.FC<LoginProps> = ({ onClose, initialTab = 'login' }) => {
  const [activeTab, setActiveTab] = useState<'login' | 'signup'>(initialTab);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [role, setRole] = useState<'tenant' | 'owner'>('tenant');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { login, signup, loginWithGoogle, loginWithFacebook } = useAuth();
  const theme = useTheme();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (activeTab === 'login') {
        await login(email, password);
      } else {
        await signup(email, password, name, role);
      }
      onClose?.();
    } catch (err: any) {
      setError(err.message || 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setError('');
    setLoading(true);
    try {
      await loginWithGoogle();
      onClose?.();
    } catch (err: any) {
      setError(err.message || 'Google login failed');
    } finally {
      setLoading(false);
    }
  };

  const handleFacebookLogin = async () => {
    setError('');
    setLoading(true);
    try {
      await loginWithFacebook();
      onClose?.();
    } catch (err: any) {
      setError(err.message || 'Facebook login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: `linear-gradient(135deg, ${alpha(theme.palette.primary.main, 0.05)} 0%, ${alpha(theme.palette.secondary.main, 0.05)} 100%)`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        py: 4,
      }}
    >
      <Container maxWidth="sm">
        <Fade in={true} timeout={800}>
          <Paper
            elevation={0}
            sx={{
              p: { xs: 3, sm: 5 },
              borderRadius: 3,
              background: 'rgba(255, 255, 255, 0.95)',
              backdropFilter: 'blur(20px)',
              border: `1px solid ${alpha(theme.palette.primary.main, 0.1)}`,
              animation: `${slideInFromBottom} 0.8s ease-out`,
              boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1)',
            }}
          >
            {/* Logo and Header */}
            <Box sx={{ textAlign: 'center', mb: 4 }}>
              <Box sx={{ mb: 3 }}>
                <CityRoostsLogo 
                  width={120} 
                  animated={true}
                  variant="dark"
                />
              </Box>
              <Typography 
                variant="h4" 
                component="h1" 
                sx={{ 
                  mb: 1,
                  fontWeight: 700,
                  background: `linear-gradient(45deg, ${theme.palette.primary.main} 30%, ${theme.palette.secondary.main} 90%)`,
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                {activeTab === 'login' ? 'Welcome Back!' : 'Join CityRoosts'}
              </Typography>
              <Typography variant="body1" color="text.secondary" sx={{ opacity: 0.8 }}>
                {activeTab === 'login' 
                  ? 'Sign in to find your perfect home' 
                  : 'Create your account to discover amazing properties'
                }
              </Typography>
            </Box>

            {error && (
              <Slide direction="down" in={!!error} mountOnEnter unmountOnExit>
                <Alert 
                  severity="error" 
                  sx={{ 
                    mb: 3,
                    borderRadius: 2,
                    animation: `${pulseGlow} 2s infinite`,
                  }}
                >
                  {error}
                </Alert>
              </Slide>
            )}

            {/* Tab Toggle */}
            <Box sx={{ display: 'flex', mb: 4, borderRadius: 2, p: 0.5, bgcolor: 'grey.100' }}>
              <Button
                fullWidth
                variant={activeTab === 'login' ? 'contained' : 'text'}
                onClick={() => setActiveTab('login')}
                sx={{ borderRadius: 1.5, py: 1.5 }}
              >
                Sign In
              </Button>
              <Button
                fullWidth
                variant={activeTab === 'signup' ? 'contained' : 'text'}
                onClick={() => setActiveTab('signup')}
                sx={{ borderRadius: 1.5, py: 1.5 }}
              >
                Sign Up
              </Button>
            </Box>

            {/* Social Login Buttons */}
            <Box sx={{ mb: 4 }}>
              <Typography 
                variant="body2" 
                color="text.secondary" 
                align="center" 
                sx={{ mb: 2, fontWeight: 500 }}
              >
                Quick sign in with
              </Typography>
              <Box sx={{ display: 'flex', gap: 2, mb: 3 }}>
                <Button
                  fullWidth
                  variant="outlined"
                  startIcon={<Google />}
                  onClick={handleGoogleLogin}
                  disabled={loading}
                  sx={{
                    py: 1.5,
                    borderRadius: 2,
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      transform: 'translateY(-2px)',
                      boxShadow: '0 8px 20px rgba(219, 68, 55, 0.2)',
                    },
                  }}
                >
                  Google
                </Button>
                <Button
                  fullWidth
                  variant="outlined"
                  startIcon={<Facebook />}
                  onClick={handleFacebookLogin}
                  disabled={loading}
                  sx={{
                    py: 1.5,
                    borderRadius: 2,
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      transform: 'translateY(-2px)',
                      boxShadow: '0 8px 20px rgba(66, 103, 178, 0.2)',
                    },
                  }}
                >
                  Facebook
                </Button>
              </Box>

              <Divider sx={{ my: 3 }}>
                <Typography variant="body2" color="text.secondary">
                  or continue with email
                </Typography>
              </Divider>
            </Box>

            {/* Login/Signup Form */}
            <Box component="form" onSubmit={handleSubmit}>
              {activeTab === 'signup' && (
                <TextField
                  fullWidth
                  label="Full Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  margin="normal"
                  required
                  sx={{ mb: 2 }}
                />
              )}

              <TextField
                fullWidth
                label="Email Address"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                margin="normal"
                required
                sx={{ mb: 2 }}
              />

              <TextField
                fullWidth
                label="Password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                margin="normal"
                required
                InputProps={{
                  endAdornment: (
                    <IconButton
                      onClick={() => setShowPassword(!showPassword)}
                      edge="end"
                    >
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  ),
                }}
                sx={{ mb: 2 }}
              />

              {activeTab === 'signup' && (
                <FormControl fullWidth margin="normal" sx={{ mb: 2 }}>
                  <InputLabel>I am a</InputLabel>
                  <Select
                    value={role}
                    onChange={(e) => setRole(e.target.value as 'tenant' | 'owner')}
                    label="I am a"
                  >
                    <MenuItem value="tenant">Tenant</MenuItem>
                    <MenuItem value="owner">Property Owner</MenuItem>
                  </Select>
                </FormControl>
              )}

              {activeTab === 'login' && (
                <FormControlLabel
                  control={
                    <Checkbox
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                    />
                  }
                  label="Remember me"
                  sx={{ mb: 2 }}
                />
              )}

              <Button
                type="submit"
                fullWidth
                variant="contained"
                disabled={loading}
                sx={{
                  py: 1.5,
                  borderRadius: 2,
                  fontSize: '1.1rem',
                  fontWeight: 600,
                  mt: 2,
                  mb: 3,
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-2px)',
                  },
                }}
              >
                {loading ? 'Please wait...' : (activeTab === 'login' ? 'Sign In' : 'Create Account')}
              </Button>

              {activeTab === 'login' && (
                <Box sx={{ textAlign: 'center', mb: 2 }}>
                  <Link href="#" variant="body2" color="primary">
                    Forgot your password?
                  </Link>
                </Box>
              )}
            </Box>

            {/* Footer */}
            <Box sx={{ textAlign: 'center', pt: 3, borderTop: '1px solid', borderColor: 'divider' }}>
              <Typography variant="body2" color="text.secondary">
                {activeTab === 'login' ? "Don't have an account? " : "Already have an account? "}
                <Link
                  component="button"
                  type="button"
                  variant="body2"
                  color="primary"
                  sx={{ fontWeight: 500 }}
                  onClick={() => setActiveTab(activeTab === 'login' ? 'signup' : 'login')}
                >
                  {activeTab === 'login' ? 'Sign up' : 'Sign in'}
                </Link>
              </Typography>
            </Box>
          </Paper>
        </Fade>
      </Container>
    </Box>
  );
};
