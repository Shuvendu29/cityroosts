import React, { useState } from 'react';
import { Box, Typography, Button, TextField, Stack, Alert } from '@mui/material';
import { assignTask } from '../utils/adminApi';

export default function SuperAdminPanel() {
  const [taskForm, setTaskForm] = useState({ team: '', task: '', assignedTo: '' });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  const handleAssignTask = async () => {
    setLoading(true); setError(''); setSuccess('');
    try {
      const res: any = await assignTask(taskForm);
      setSuccess('Task assigned: ' + res.data.id);
    } catch (err: any) {
      setError(err.message || 'Failed to assign task');
    } finally { setLoading(false); }
  };

  return (
    <Box sx={{ maxWidth: 500, mx: 'auto', mt: 4, p: 2 }}>
      <Typography variant="h4" sx={{ mb: 2 }}>Super Admin Panel</Typography>
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}
      <Stack spacing={3}>
        <Box>
          <Typography variant="h6">Assign Task</Typography>
          <TextField label="Team" value={taskForm.team} onChange={e => setTaskForm({ ...taskForm, team: e.target.value })} fullWidth sx={{ mb: 1 }} />
          <TextField label="Task" value={taskForm.task} onChange={e => setTaskForm({ ...taskForm, task: e.target.value })} fullWidth sx={{ mb: 1 }} />
          <TextField label="Assigned To (User ID)" value={taskForm.assignedTo} onChange={e => setTaskForm({ ...taskForm, assignedTo: e.target.value })} fullWidth sx={{ mb: 1 }} />
          <Button variant="contained" onClick={handleAssignTask} disabled={loading}>Assign Task</Button>
        </Box>
      </Stack>
    </Box>
  );
}
