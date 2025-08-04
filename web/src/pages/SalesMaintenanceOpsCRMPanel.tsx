import React, { useState } from 'react';
import { Box, Typography, Button, Stack, Alert } from '@mui/material';
import { getCRMData } from '../utils/adminApi';

export default function SalesMaintenanceOpsCRMPanel() {
  const [crmData, setCrmData] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  const handleGetCRMData = async () => {
    setLoading(true); setError(''); setSuccess('');
    try {
      const res: any = await getCRMData();
      setCrmData(res.data);
      setSuccess('CRM data loaded');
    } catch (err: any) {
      setError(err.message || 'Failed to load CRM data');
    } finally { setLoading(false); }
  };

  return (
    <Box sx={{ maxWidth: 600, mx: 'auto', mt: 4, p: 2 }}>
      <Typography variant="h4" sx={{ mb: 2 }}>CRM Panel (Sales/Maintenance/Ops)</Typography>
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}
      <Stack spacing={3}>
        <Box>
          <Button variant="contained" onClick={handleGetCRMData} disabled={loading}>Load CRM Data</Button>
          {crmData && (
            <Box sx={{ mt: 2 }}>
              <Typography variant="subtitle1">Owners:</Typography>
              <pre>{JSON.stringify(crmData.owners, null, 2)}</pre>
              <Typography variant="subtitle1">Customers:</Typography>
              <pre>{JSON.stringify(crmData.customers, null, 2)}</pre>
            </Box>
          )}
        </Box>
      </Stack>
    </Box>
  );
}
