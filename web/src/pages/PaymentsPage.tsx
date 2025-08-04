import React from 'react';
import { useEffect, useState } from 'react';
import { Container, Typography, Box, Stack, Alert } from '@mui/material';
import { db } from '../utils/firebase';
import { collection, getDocs } from 'firebase/firestore';

const PaymentsPage: React.FC = () => {
  const [payments, setPayments] = useState<any[]>([]);
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchPayments() {
      try {
        const snap = await getDocs(collection(db, 'payments'));
        setPayments(snap.docs.map(doc => doc.data()));
      } catch (err: any) {
        setError('Failed to fetch payments');
      }
    }
    fetchPayments();
  }, []);

  return (
    <Container maxWidth="lg">
      <Box sx={{ py: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Payments
        </Typography>
        <Typography variant="body1" sx={{ mb: 4 }}>
          Manage your rental payments, view payment history, and set up automatic payments.
        </Typography>
        {error && <Alert severity="error">{error}</Alert>}
        <Stack spacing={2}>
          {payments.length === 0 ? (
            <Typography>No payments found.</Typography>
          ) : (
            payments.map((pay, idx) => (
              <Box key={idx}>
                <Typography>
                  {pay.method} - ₹{pay.amount} ({pay.status})
                </Typography>
              </Box>
            ))
          )}
        </Stack>
      </Box>
    </Container>
  );
};

export default PaymentsPage;
