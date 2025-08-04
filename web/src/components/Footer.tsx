import React from 'react';
import { Box, Typography, Container, Link, Grid } from '@mui/material';

const Footer: React.FC = () => {
  return (
    <Box
      component="footer"
      sx={{
        py: 3,
        px: 2,
        mt: 'auto',
        backgroundColor: (theme) =>
          theme.palette.mode === 'light'
            ? theme.palette.grey[200]
            : theme.palette.grey[800],
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={3}>
          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="h6" color="text.primary" gutterBottom>
              CityRoosts
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Your trusted house rental platform
            </Typography>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="h6" color="text.primary" gutterBottom>
              Quick Links
            </Typography>
            <Link href="/properties" color="inherit" underline="hover">
              Properties
            </Link>
            <br />
            <Link href="/services" color="inherit" underline="hover">
              Services
            </Link>
            <br />
            <Link href="/payments" color="inherit" underline="hover">
              Payments
            </Link>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="h6" color="text.primary" gutterBottom>
              Support
            </Typography>
            <Link href="mailto:support@cityroosts.com" color="inherit" underline="hover">
              Contact Us
            </Link>
            <br />
            <Link href="/help" color="inherit" underline="hover">
              Help Center
            </Link>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="h6" color="text.primary" gutterBottom>
              Legal
            </Typography>
            <Link href="/privacy" color="inherit" underline="hover">
              Privacy Policy
            </Link>
            <br />
            <Link href="/terms" color="inherit" underline="hover">
              Terms of Service
            </Link>
          </Grid>
        </Grid>
        <Box mt={3}>
          <Typography variant="body2" color="text.secondary" align="center">
            {'© '}
            {new Date().getFullYear()}
            {' CityRoosts. All rights reserved.'}
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;
