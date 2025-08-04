import React from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  Button,
  Stack,
  Chip,
  Alert,
} from '@mui/material';
import { useEffect, useState } from 'react';
import { db, auth } from '../utils/firebase';
import { collection, query, where, getDocs, addDoc, doc, getDoc } from 'firebase/firestore';
import { uploadPropertyDetails } from '../utils/propertyOwnerApi';

// Get ownerId from authenticated user
function useOwnerId() {
  const [ownerId, setOwnerId] = useState<string | null>(null);
  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged(user => {
      setOwnerId(user ? user.uid : null);
    });
    return () => unsubscribe();
  }, []);
  return ownerId;
}

export default function PropertyOwnerDashboard() {
  const ownerId = useOwnerId();
  const [owner, setOwner] = useState<any>({ name: '', phone: '' });
  const [monthlyCollections, setMonthlyCollections] = useState<any[]>([]);
  const [properties, setProperties] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    if (!ownerId) return;
    setLoading(true);
    async function fetchData() {
      try {
        // Debug: log ownerId
        console.log('Authenticated ownerId:', ownerId);
        // Fetch owner info by document ID (modular SDK)
        const ownerRef = doc(db, 'owners', ownerId);
        const ownerSnap = await getDoc(ownerRef);
        if (ownerSnap.exists()) {
          setOwner(ownerSnap.data());
        } else {
          console.warn('No owner document found for ownerId:', ownerId);
        }
        // Fetch monthly collections
        const collSnap = await getDocs(query(collection(db, 'collections'), where('ownerId', '==', ownerId)));
        setMonthlyCollections(collSnap.docs.map(doc => doc.data()));
        // Fetch properties
        const propSnap = await getDocs(query(collection(db, 'properties'), where('ownerId', '==', ownerId)));
        setProperties(propSnap.docs.map(doc => doc.data()));
      } catch (err: any) {
        setError('Failed to fetch dashboard data');
        console.error('Dashboard fetch error:', err);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, [ownerId]);

  const handleListNewProperty = async () => {
    if (!ownerId) {
      setError('You must be logged in to list a property.');
      return;
    }
    setLoading(true);
    setError('');
    setSuccess('');
    try {
      // Example property details
      const details = {
        title: 'New Property',
        location: 'Enter location',
        images: [],
        liveLocation: '',
      };
      await uploadPropertyDetails(ownerId, details);
      setSuccess('Property listing request submitted!');
    } catch (err: any) {
      setError(err.message || 'Failed to list property');
    } finally {
      setLoading(false);
    }
  };

  if (!ownerId) {
    return (
      <Box sx={{ p: { xs: 2, md: 4 }, bgcolor: 'background.default', minHeight: '100vh', textAlign: 'center' }}>
        <Typography variant="h5" sx={{ mt: 8 }}>
          Please log in to view your dashboard.
        </Typography>
      </Box>
    );
  }

  if (loading) {
    return (
      <Box sx={{ p: { xs: 2, md: 4 }, bgcolor: 'background.default', minHeight: '100vh', textAlign: 'center' }}>
        <Typography variant="h6" sx={{ mt: 8 }}>Loading dashboard...</Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ p: { xs: 2, md: 4 }, bgcolor: 'background.default', minHeight: '100vh' }}>
      <Typography variant="h4" sx={{ mb: 2, fontWeight: 700 }}>
        Welcome, {owner.name || 'Property Owner'}
      </Typography>
      <Typography variant="subtitle1" sx={{ mb: 4 }}>
        Property Owner Dashboard | Mobile: {owner.phone || 'N/A'}
      </Typography>
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}
      <Grid container spacing={4}>
        <Grid item xs={12} md={6}>
          <Card sx={{ mb: 2 }}>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 2 }}>
                Monthly Collections
              </Typography>
              <Stack spacing={1}>
                {monthlyCollections.length === 0 ? (
                  <Typography>No collections found.</Typography>
                ) : (
                  monthlyCollections.map((col) => (
                    <Box key={col.month || col.id} sx={{ display: 'flex', justifyContent: 'space-between' }}>
                      <Typography>{col.month || col.period}</Typography>
                      <Typography sx={{ fontWeight: 600 }}>₹{col.amount || col.total}</Typography>
                    </Box>
                  ))
                )}
              </Stack>
            </CardContent>
          </Card>
          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 2 }}>
                Raise Request to List New Property
              </Typography>
              <Button variant="contained" color="primary" onClick={handleListNewProperty} disabled={loading}>
                {loading ? 'Listing...' : 'List New Property'}
              </Button>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 2 }}>
                My Properties
              </Typography>
              <Stack spacing={2}>
                {properties.length === 0 ? (
                  <Typography>No properties found.</Typography>
                ) : (
                  properties.map((property) => (
                    <Box key={property.id} sx={{ borderBottom: '1px solid #eee', pb: 1 }}>
                      <Typography sx={{ fontWeight: 600 }}>{property.title}</Typography>
                      <Typography variant="body2" color="text.secondary">{property.location}</Typography>
                      <Stack direction="row" spacing={1} sx={{ mt: 1 }}>
                        <Chip label={property.status} color={property.status === 'active' ? 'success' : 'default'} size="small" />
                        <Chip label={`Revenue: ₹${property.revenue || 0}`} color="primary" size="small" />
                      </Stack>
                    </Box>
                  ))
                )}
              </Stack>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}
