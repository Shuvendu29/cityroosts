import React, { useEffect, useState } from 'react';
import { db } from '../utils/firebase';
import { collection, getDocs } from 'firebase/firestore';
import { Box, Typography, Stack, Alert } from '@mui/material';

export default function FinancePanel() {
  const [reports, setReports] = useState<any[]>([]);
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchReports() {
      try {
        const snap = await getDocs(collection(db, 'financialReports'));
        setReports(snap.docs.map(doc => doc.data()));
      } catch (err: any) {
        setError('Failed to fetch financial reports');
      }
    }
    fetchReports();
  }, []);

  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h5">Finance Panel</Typography>
      {error && <Alert severity="error">{error}</Alert>}
      <Stack spacing={2} sx={{ mt: 2 }}>
        {reports.map((rep, idx) => (
          <Box key={idx}>
            <Typography>
              {rep.period}: Income ₹{rep.totalIncome} / Expense ₹{rep.totalExpense}
            </Typography>
          </Box>
        ))}
      </Stack>
    </Box>
  );
}
