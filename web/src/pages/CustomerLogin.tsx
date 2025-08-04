import React, { useState } from 'react';
import {
  Card,
  CardContent,
  Typography,
  Button,
  TextField,
  Box,
  Divider,
  IconButton,
  InputAdornment,
} from '@mui/material';
import GoogleIcon from '@mui/icons-material/Google';
import PhoneAndroidIcon from '@mui/icons-material/PhoneAndroid';
import EmailIcon from '@mui/icons-material/Email';
import CityRoostsLogo from '../components/CityRoostsLogo';

export default function CustomerLogin() {
  const [step, setStep] = useState<'choose'|'otp'|'email'|'google'>('choose');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [email, setEmail] = useState('');

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', bgcolor: 'background.default' }}>
      <Card sx={{ maxWidth: 400, width: '100%', p: 3, boxShadow: 3 }}>
        <CardContent>
          <Box sx={{ textAlign: 'center', mb: 2 }}>
            <CityRoostsLogo width={80} animated={true} />
          </Box>
          <Typography variant="h5" sx={{ mb: 2, textAlign: 'center' }}>Login to CityRoosts</Typography>
          {step === 'choose' && (
            <>
              <Button fullWidth variant="outlined" startIcon={<GoogleIcon />} sx={{ mb: 2 }} onClick={() => setStep('google')}>
                Login with Google
              </Button>
              <Button fullWidth variant="outlined" startIcon={<EmailIcon />} sx={{ mb: 2 }} onClick={() => setStep('email')}>
                Login with Email
              </Button>
              <Divider sx={{ my: 2 }}>or</Divider>
              <TextField
                fullWidth
                label="Mobile Number"
                type="tel"
                value={phone}
                onChange={e => setPhone(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <PhoneAndroidIcon />
                    </InputAdornment>
                  ),
                }}
                sx={{ mb: 2 }}
              />
              <Button
                fullWidth
                variant="contained"
                disabled={!phone.match(/^\d{10}$/)}
                onClick={() => setStep('otp')}
              >
                Send OTP
              </Button>
            </>
          )}
          {step === 'otp' && (
            <>
              <Typography variant="body1" sx={{ mb: 2 }}>Enter OTP sent to {phone}</Typography>
              <TextField
                fullWidth
                label="OTP"
                value={otp}
                onChange={e => setOtp(e.target.value)}
                sx={{ mb: 2 }}
              />
              <Button fullWidth variant="contained" disabled={otp.length < 4} sx={{ mb: 2 }}>
                Verify & Login
              </Button>
              <Button fullWidth variant="text" onClick={() => setStep('choose')}>Back</Button>
            </>
          )}
          {step === 'email' && (
            <>
              <TextField
                fullWidth
                label="Email"
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                sx={{ mb: 2 }}
              />
              <Button fullWidth variant="contained" disabled={!email.includes('@')} sx={{ mb: 2 }}>
                Login with Email
              </Button>
              <Button fullWidth variant="text" onClick={() => setStep('choose')}>Back</Button>
            </>
          )}
          {step === 'google' && (
            <>
              <Typography variant="body1" sx={{ mb: 2 }}>Google login flow goes here.</Typography>
              <Button fullWidth variant="text" onClick={() => setStep('choose')}>Back</Button>
            </>
          )}
        </CardContent>
      </Card>
    </Box>
  );
}
