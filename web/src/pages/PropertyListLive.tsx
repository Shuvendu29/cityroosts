import React, { useEffect, useState } from 'react';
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
  CircularProgress,
  Alert,
} from '@mui/material';
import { getPropertiesApiUrl } from '../utils/firebase';
import { sampleProperties } from '../data/sampleProperties';

export default function PropertyListLive() {
  const [properties, setProperties] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch(getPropertiesApiUrl)
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data) && data.length > 0) {
          setProperties(data);
        } else {
          setProperties(sampleProperties);
        }
        setLoading(false);
      })
      .catch(err => {
        setError('Failed to fetch properties, showing sample data.');
        setProperties(sampleProperties);
        setLoading(false);
      });
  }, []);

  if (loading) return <Box sx={{ textAlign: 'center', mt: 6 }}><CircularProgress /></Box>;
  return (
    <Box sx={{ p: { xs: 2, md: 4 }, bgcolor: 'background.default', minHeight: '100vh' }}>
      <Typography variant="h4" sx={{ mb: 4, fontWeight: 700 }}>
        Live Properties from Backend
      </Typography>
      {error && <Alert severity="warning" sx={{ mb: 2 }}>{error}</Alert>}
      <Grid container spacing={4}>
        {properties.map((property) => (
          <Grid item xs={12} sm={6} md={4} key={property.id}>
            <Card sx={{ boxShadow: 3 }}>
              <CardMedia
                component="img"
                height="180"
                image={property.image || '/images/property1.jpg'}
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
                <Stack direction="row" spacing={1} sx={{ mt: 1, flexWrap: 'wrap' }}>
                  {property.amenities && property.amenities.map((amenity: string) => (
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
