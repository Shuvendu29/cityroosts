import React, { useEffect, useState } from 'react';
import { db } from '../utils/firebase';
import { collection, getDocs } from 'firebase/firestore';
import { Box, Typography, Stack, Alert } from '@mui/material';

export default function HRPanel() {
  const [employees, setEmployees] = useState<any[]>([]);
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchEmployees() {
      try {
        const snap = await getDocs(collection(db, 'employees'));
        setEmployees(snap.docs.map(doc => doc.data()));
      } catch (err: any) {
        setError('Failed to fetch employees');
      }
    }
    fetchEmployees();
  }, []);

  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h5">HR Panel</Typography>
      {error && <Alert severity="error">{error}</Alert>}
      <Stack spacing={2} sx={{ mt: 2 }}>
        {employees.map((emp, idx) => (
          <Box key={idx}>
            <Typography>
              {emp.name} - {emp.role} ({emp.department})
            </Typography>
          </Box>
        ))}
      </Stack>
    </Box>
  );
}
