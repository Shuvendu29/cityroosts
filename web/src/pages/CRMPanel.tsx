import React, { useEffect, useState } from 'react';
import { db } from '../utils/firebase';
import { collection, getDocs, addDoc } from 'firebase/firestore';
import { Box, Typography, Button, Stack, Alert } from '@mui/material';

export default function CRMPanel() {
  const [leads, setLeads] = useState<any[]>([]);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function fetchLeads() {
      try {
        const snap = await getDocs(collection(db, 'leads'));
        setLeads(snap.docs.map(doc => doc.data()));
      } catch (err: any) {
        setError('Failed to fetch leads');
      }
    }
    fetchLeads();
  }, []);

  const handleAddLead = async () => {
    setLoading(true);
    setError('');
    setSuccess('');
    try {
      await addDoc(collection(db, 'leads'), {
        name: 'New Lead',
        email: 'lead@example.com',
        phone: '1234567890',
        status: 'new',
        createdAt: new Date().toISOString(),
      });
      setSuccess('Lead added!');
    } catch (err: any) {
      setError('Failed to add lead');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h5">CRM Panel</Typography>
      {error && <Alert severity="error">{error}</Alert>}
      {success && <Alert severity="success">{success}</Alert>}
      <Button onClick={handleAddLead} disabled={loading}>
        {loading ? 'Adding...' : 'Add Lead'}
      </Button>
      <Stack spacing={2} sx={{ mt: 2 }}>
        {leads.map((lead, idx) => (
          <Box key={idx}>
            <Typography>
              {lead.name} - {lead.email} ({lead.status})
            </Typography>
          </Box>
        ))}
      </Stack>
    </Box>
  );
}
