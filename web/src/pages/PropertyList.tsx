
import React from 'react';
import {
  Box,
  Grid,
  Card,
  CardMedia,
  CardContent,
  Typography,
  Button,
  Chip,
  Stack,
} from '@mui/material';
import { sampleProperties } from '../data/sampleProperties';

export default function PropertyList() {
  return (
    <Box sx={{ p: { xs: 2, md: 4 }, bgcolor: 'background.default', minHeight: '100vh' }}>
      <Typography variant="h4" sx={{ mb: 4, fontWeight: 700 }}>
        Available Properties for Rent
      </Typography>
      <Grid container spacing={4}>
        {sampleProperties.map((property) => (
          <Grid item xs={12} sm={6} md={4} key={property.id}>
            <Card sx={{ boxShadow: 3 }}>
              <CardMedia
                component="img"
                height="180"
                image={property.image}
                alt={property.title}
                sx={{ objectFit: 'cover' }}
              />
              <CardContent>
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                  {property.title}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {property.location}
                </Typography>
                <Typography variant="subtitle1" sx={{ mt: 1, fontWeight: 700 }}>
                  ₹{property.price}/month
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                  {property.description}
                </Typography>
                <Stack direction="row" spacing={1} sx={{ mt: 1, flexWrap: 'wrap' }}>
                  {property.amenities.map((amenity) => (
                    <Chip key={amenity} label={amenity} size="small" color="primary" />
                  ))}
                </Stack>
                <Button variant="contained" fullWidth sx={{ mt: 2 }}>
                  View Details
                </Button>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
