import React, { useEffect, useState } from 'react';
import { db } from '../utils/firebase';
import { collection, getDocs, addDoc } from 'firebase/firestore';
import { Box, Typography, Button, Stack, Alert } from '@mui/material';

export default function ServiceRequestsPage() {
  const [requests, setRequests] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    async function fetchRequests() {
      try {
        const snap = await getDocs(collection(db, 'serviceRequests'));
        setRequests(snap.docs.map(doc => doc.data()));
      } catch (err: any) {
        setError('Failed to fetch service requests');
      }
    }
    fetchRequests();
  }, []);

  const handleAddRequest = async () => {
    setLoading(true);
    setError('');
    setSuccess('');
    try {
      await addDoc(collection(db, 'serviceRequests'), {
        propertyId: 'samplePropertyId',
        type: 'Cleaning',
        description: 'Need cleaning service',
        status: 'open',
        requestedAt: new Date().toISOString(),
      });
      setSuccess('Service request added!');
    } catch (err: any) {
      setError('Failed to add request');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h5">Service Requests</Typography>
      {error && <Alert severity="error">{error}</Alert>}
      {success && <Alert severity="success">{success}</Alert>}
      <Button onClick={handleAddRequest} disabled={loading}>
        {loading ? 'Adding...' : 'Add Service Request'}
      </Button>
      <Stack spacing={2} sx={{ mt: 2 }}>
        {requests.map((req, idx) => (
          <Box key={idx}>
            <Typography>{req.type}: {req.description} ({req.status})</Typography>
          </Box>
        ))}
      </Stack>
    </Box>
  );
}
