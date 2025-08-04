import React, { useState } from 'react';
import {
  Box,
  Typography,
  Stepper,
  Step,
  StepLabel,
  Button,
  TextField,
  Checkbox,
  FormControlLabel,
  Alert,
  Stack,
} from '@mui/material';
import {
  signAgreement,
  handoverKey,
  uploadPropertyDetails,
  requestApproval,
  approveProperty
} from '../utils/propertyOwnerApi';

const steps = [
  'Sign Agreement',
  'Handover Key',
  'Upload Property Details',
  'Operations Approval',
];

export default function PropertyOwnerOnboarding() {
  const [activeStep, setActiveStep] = useState(0);
  const [agreementSigned, setAgreementSigned] = useState(false);
  const [keyHandedOver, setKeyHandedOver] = useState(false);
  const [propertyDetails, setPropertyDetails] = useState({
    title: '',
    location: '',
    images: [],
    liveLocation: '',
  });
  const [detailsUploaded, setDetailsUploaded] = useState(false);
  const [approved, setApproved] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [ownerId] = useState('sampleOwnerId'); // Replace with actual ownerId from auth
  const [propertyId, setPropertyId] = useState('');

  const handleNext = async () => {
    setError('');
    setLoading(true);
    try {
      if (activeStep === 0) {
        if (!agreementSigned) {
          setError('Please sign the agreement to proceed.');
          setLoading(false);
          return;
        }
        await signAgreement(ownerId);
      }
      if (activeStep === 1) {
        if (!keyHandedOver) {
          setError('Please confirm key handover to proceed.');
          setLoading(false);
          return;
        }
        await handoverKey(ownerId);
      }
      if (activeStep === 2) {
        if (!propertyDetails.title || !propertyDetails.location || !detailsUploaded) {
          setError('Please upload all property details and images.');
          setLoading(false);
          return;
        }
        const id = await uploadPropertyDetails(ownerId, propertyDetails);
        setPropertyId(id);
        await requestApproval(id);
      }
      if (activeStep === 3) {
        if (!approved) {
          setError('Waiting for Operations Head approval.');
          setLoading(false);
          return;
        }
        await approveProperty(propertyId);
      }
      setActiveStep((prev) => prev + 1);
    } catch (err: any) {
      setError(err.message || 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const handleUploadDetails = () => {
    setDetailsUploaded(true);
  };

  // Simulate approval by operations head
  const handleApprove = () => {
    setApproved(true);
  };

  return (
    <Box sx={{ maxWidth: 600, mx: 'auto', mt: 4, p: 2 }}>
      <Typography variant="h5" sx={{ mb: 2 }}>
        Property Owner Onboarding
      </Typography>
      <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
        {steps.map((label) => (
          <Step key={label}>
            <StepLabel>{label}</StepLabel>
          </Step>
        ))}
      </Stepper>
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      {activeStep === 0 && (
        <Box>
          <Typography sx={{ mb: 2 }}>
            Please read and sign the agreement. All maintenance and collections will be handled by CityRoosts.
          </Typography>
          <FormControlLabel
            control={<Checkbox checked={agreementSigned} onChange={e => setAgreementSigned(e.target.checked)} />}
            label="I have read and agree to the terms."
          />
          <Button variant="contained" sx={{ mt: 2 }} onClick={handleNext} disabled={loading}>
            {loading ? 'Processing...' : 'Next'}
          </Button>
        </Box>
      )}
      {activeStep === 1 && (
        <Box>
          <Typography sx={{ mb: 2 }}>
            Please confirm you have handed over the property key to the CityRoosts team.
          </Typography>
          <FormControlLabel
            control={<Checkbox checked={keyHandedOver} onChange={e => setKeyHandedOver(e.target.checked)} />}
            label="I have handed over the key."
          />
          <Button variant="contained" sx={{ mt: 2 }} onClick={handleNext} disabled={loading}>
            {loading ? 'Processing...' : 'Next'}
          </Button>
        </Box>
      )}
      {activeStep === 2 && (
        <Box>
          <Typography sx={{ mb: 2 }}>
            Upload property details, images, and live location.
          </Typography>
          <Stack spacing={2}>
            <TextField
              label="Property Title"
              value={propertyDetails.title}
              onChange={e => setPropertyDetails({ ...propertyDetails, title: e.target.value })}
              fullWidth
              required
            />
            <TextField
              label="Location"
              value={propertyDetails.location}
              onChange={e => setPropertyDetails({ ...propertyDetails, location: e.target.value })}
              fullWidth
              required
            />
            <TextField
              label="Live Location (Google Maps Link)"
              value={propertyDetails.liveLocation}
              onChange={e => setPropertyDetails({ ...propertyDetails, liveLocation: e.target.value })}
              fullWidth
            />
            {/* Simulate image upload */}
            <Button variant="outlined" onClick={handleUploadDetails}>
              Upload Images
            </Button>
            {detailsUploaded && <Alert severity="success">Images uploaded!</Alert>}
          </Stack>
          <Button variant="contained" sx={{ mt: 2 }} onClick={handleNext} disabled={loading}>
            {loading ? 'Processing...' : 'Next'}
          </Button>
        </Box>
      )}
      {activeStep === 3 && (
        <Box>
          <Typography sx={{ mb: 2 }}>
            Waiting for Operations Head approval...
          </Typography>
          <Button variant="contained" color="success" onClick={handleApprove} disabled={approved}>
            Approve Property
          </Button>
          {approved && <Alert severity="success" sx={{ mt: 2 }}>Property approved! It will now reflect on the main page.</Alert>}
          <Button variant="contained" sx={{ mt: 2, ml: 2 }} onClick={handleNext} disabled={!approved || loading}>
            {loading ? 'Processing...' : 'Finish'}
          </Button>
        </Box>
      )}
      {activeStep === steps.length && (
        <Alert severity="success" sx={{ mt: 4 }}>
          Onboarding complete! Your property is now listed and managed by CityRoosts.
        </Alert>
      )}
    </Box>
  );
}
