import React from 'react';
import { Container, Typography, Box } from '@mui/material';

const ServicesPage: React.FC = () => {
  return (
    <Container maxWidth="lg">
      <Box sx={{ py: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Services
        </Typography>
        <Typography variant="body1">
          Book maintenance, cleaning, and renovation services for your property.
        </Typography>
      </Box>
    </Container>
  );
};

export default ServicesPage;
