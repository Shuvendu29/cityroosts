import React, { useState } from 'react';
import { Box, Typography, Button, TextField, Stack, Alert } from '@mui/material';
import { addEmployee, approveEmployee, approveProperty, assignTask, getCRMData } from '../utils/adminApi';

export default function AdminDashboard() {
  // States for forms
  const [empForm, setEmpForm] = useState({ name: '', email: '', role: '', department: '' });
  const [empId, setEmpId] = useState('');
  const [propertyId, setPropertyId] = useState('');
  const [taskForm, setTaskForm] = useState({ team: '', task: '', assignedTo: '' });
  const [crmData, setCrmData] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  // Handlers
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

  const handleApproveProperty = async () => {
    setLoading(true); setError(''); setSuccess('');
    try {
      await approveProperty({ propertyId });
      setSuccess('Property approved!');
    } catch (err: any) {
      setError(err.message || 'Failed to approve property');
    } finally { setLoading(false); }
  };

  const handleAssignTask = async () => {
    setLoading(true); setError(''); setSuccess('');
    try {
      const res: any = await assignTask(taskForm);
      setSuccess('Task assigned: ' + res.data.id);
    } catch (err: any) {
      setError(err.message || 'Failed to assign task');
    } finally { setLoading(false); }
  };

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
      <Typography variant="h4" sx={{ mb: 2 }}>Admin Dashboard</Typography>
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}
      <Stack spacing={3}>
        {/* Add Employee Form */}
        <Box>
          <Typography variant="h6">Add Employee</Typography>
          <TextField label="Name" value={empForm.name} onChange={e => setEmpForm({ ...empForm, name: e.target.value })} fullWidth sx={{ mb: 1 }} />
          <TextField label="Email" value={empForm.email} onChange={e => setEmpForm({ ...empForm, email: e.target.value })} fullWidth sx={{ mb: 1 }} />
          <TextField label="Role" value={empForm.role} onChange={e => setEmpForm({ ...empForm, role: e.target.value })} fullWidth sx={{ mb: 1 }} />
          <TextField label="Department" value={empForm.department} onChange={e => setEmpForm({ ...empForm, department: e.target.value })} fullWidth sx={{ mb: 1 }} />
          <Button variant="contained" onClick={handleAddEmployee} disabled={loading}>Add Employee</Button>
        </Box>
        {/* Approve Employee */}
        <Box>
          <Typography variant="h6">Approve Employee</Typography>
          <TextField label="Employee ID" value={empId} onChange={e => setEmpId(e.target.value)} fullWidth sx={{ mb: 1 }} />
          <Button variant="contained" onClick={handleApproveEmployee} disabled={loading}>Approve Employee</Button>
        </Box>
        {/* Approve Property */}
        <Box>
          <Typography variant="h6">Approve Property</Typography>
          <TextField label="Property ID" value={propertyId} onChange={e => setPropertyId(e.target.value)} fullWidth sx={{ mb: 1 }} />
          <Button variant="contained" onClick={handleApproveProperty} disabled={loading}>Approve Property</Button>
        </Box>
        {/* Assign Task */}
        <Box>
          <Typography variant="h6">Assign Task</Typography>
          <TextField label="Team" value={taskForm.team} onChange={e => setTaskForm({ ...taskForm, team: e.target.value })} fullWidth sx={{ mb: 1 }} />
          <TextField label="Task" value={taskForm.task} onChange={e => setTaskForm({ ...taskForm, task: e.target.value })} fullWidth sx={{ mb: 1 }} />
          <TextField label="Assigned To (User ID)" value={taskForm.assignedTo} onChange={e => setTaskForm({ ...taskForm, assignedTo: e.target.value })} fullWidth sx={{ mb: 1 }} />
          <Button variant="contained" onClick={handleAssignTask} disabled={loading}>Assign Task</Button>
        </Box>
        {/* Get CRM Data */}
        <Box>
          <Typography variant="h6">Get CRM Data</Typography>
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
