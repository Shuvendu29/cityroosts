import React, { useEffect, useState } from 'react';
import { db } from '../utils/firebase';
import { collection, getDocs, addDoc } from 'firebase/firestore';
import { Box, Typography, Button, Stack, Alert } from '@mui/material';

export default function TenantPage() {
  const [bookings, setBookings] = useState<any[]>([]);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function fetchBookings() {
      try {
        const snap = await getDocs(collection(db, 'bookings'));
        setBookings(snap.docs.map(doc => doc.data()));
      } catch (err: any) {
        setError('Failed to fetch bookings');
      }
    }
    fetchBookings();
  }, []);

  const handleRequestService = async () => {
    setLoading(true);
    setError('');
    setSuccess('');
    try {
      await addDoc(collection(db, 'serviceRequests'), {
        propertyId: 'samplePropertyId',
        type: 'Maintenance',
        description: 'Need maintenance',
        status: 'open',
        requestedAt: new Date().toISOString(),
      });
      setSuccess('Service request submitted!');
    } catch (err: any) {
      setError('Failed to submit request');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h5">Tenant Dashboard</Typography>
      {error && <Alert severity="error">{error}</Alert>}
      {success && <Alert severity="success">{success}</Alert>}
      <Button onClick={handleRequestService} disabled={loading}>
        {loading ? 'Requesting...' : 'Request Maintenance Service'}
      </Button>
      <Stack spacing={2} sx={{ mt: 2 }}>
        {bookings.map((booking, idx) => (
          <Box key={idx}>
            <Typography>
              {booking.propertyId} - {booking.status} ({booking.startDate} to {booking.endDate})
            </Typography>
          </Box>
        ))}
      </Stack>
    </Box>
  );
}
