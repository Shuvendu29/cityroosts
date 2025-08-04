import React, { useState } from 'react';
import { Box, Typography, Button, TextField, Stack, Alert } from '@mui/material';
import { addEmployee, approveEmployee } from '../utils/adminApi';

export default function HRAdminPanel() {
  const [empForm, setEmpForm] = useState({ name: '', email: '', role: '', department: '' });
  const [empId, setEmpId] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  const handleAddEmployee = async () => {
    setLoading(true); setError(''); setSuccess('');
    try {
      const res: any = await addEmployee(empForm);
      setSuccess('Employee added: ' + res.data.id);
    } catch (err: any) {
      setError(err.message || 'Failed to add employee');
    } finally { setLoading(false); }
  };

  const handleApproveEmployee = async () => {
    setLoading(true); setError(''); setSuccess('');
    try {
      await approveEmployee({ employeeId: empId });
      setSuccess('Employee approved!');
    } catch (err: any) {
      setError(err.message || 'Failed to approve employee');
    } finally { setLoading(false); }
  };

  return (
    <Box sx={{ maxWidth: 500, mx: 'auto', mt: 4, p: 2 }}>
      <Typography variant="h4" sx={{ mb: 2 }}>HR Admin Panel</Typography>
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}
      <Stack spacing={3}>
        <Box>
          <Typography variant="h6">Add Employee</Typography>
          <TextField label="Name" value={empForm.name} onChange={e => setEmpForm({ ...empForm, name: e.target.value })} fullWidth sx={{ mb: 1 }} />
          <TextField label="Email" value={empForm.email} onChange={e => setEmpForm({ ...empForm, email: e.target.value })} fullWidth sx={{ mb: 1 }} />
          <TextField label="Role" value={empForm.role} onChange={e => setEmpForm({ ...empForm, role: e.target.value })} fullWidth sx={{ mb: 1 }} />
          <TextField label="Department" value={empForm.department} onChange={e => setEmpForm({ ...empForm, department: e.target.value })} fullWidth sx={{ mb: 1 }} />
          <Button variant="contained" onClick={handleAddEmployee} disabled={loading}>Add Employee</Button>
        </Box>
        <Box>
          <Typography variant="h6">Approve Employee</Typography>
          <TextField label="Employee ID" value={empId} onChange={e => setEmpId(e.target.value)} fullWidth sx={{ mb: 1 }} />
          <Button variant="contained" onClick={handleApproveEmployee} disabled={loading}>Approve Employee</Button>
        </Box>
      </Stack>
    </Box>
  );
}
