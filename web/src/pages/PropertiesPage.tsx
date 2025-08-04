import React from 'react';
import { Container, Typography, Box } from '@mui/material';
import PropertyList from './PropertyList';

const PropertiesPage: React.FC = () => {
  return (
    <Container maxWidth="lg">
      <Box sx={{ py: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Properties
        </Typography>
        <Typography variant="body1" sx={{ mb: 4 }}>
          Browse and manage properties. Search for rentals or list your own property.
        </Typography>
        <PropertyList />
      </Box>
    </Container>
  );
};

export default PropertiesPage;
