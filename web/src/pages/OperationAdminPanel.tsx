import React, { useState } from 'react';
import { Box, Typography, Button, TextField, Stack, Alert } from '@mui/material';
import { approveProperty } from '../utils/adminApi';

export default function OperationAdminPanel() {
  const [propertyId, setPropertyId] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  const handleApproveProperty = async () => {
    setLoading(true); setError(''); setSuccess('');
    try {
      await approveProperty({ propertyId });
      setSuccess('Property approved!');
    } catch (err: any) {
      setError(err.message || 'Failed to approve property');
    } finally { setLoading(false); }
  };

  return (
    <Box sx={{ maxWidth: 500, mx: 'auto', mt: 4, p: 2 }}>
      <Typography variant="h4" sx={{ mb: 2 }}>Operation Admin Panel</Typography>
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}
      <Stack spacing={3}>
        <Box>
          <Typography variant="h6">Approve Property</Typography>
          <TextField label="Property ID" value={propertyId} onChange={e => setPropertyId(e.target.value)} fullWidth sx={{ mb: 1 }} />
          <Button variant="contained" onClick={handleApproveProperty} disabled={loading}>Approve Property</Button>
        </Box>
      </Stack>
    </Box>
  );
}
