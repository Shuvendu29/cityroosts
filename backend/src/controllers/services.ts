import { Router } from 'express';
import * as admin from 'firebase-admin';

const router = Router();
const db = admin.firestore();

// Get all services
router.get('/', async (req, res) => {
  try {
    const snapshot = await db.collection('services').get();
    const services = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    res.json(services);
  } catch (error) {
    console.error('Error fetching services:', error);
    res.status(500).json({ error: 'Failed to fetch services' });
  }
});

// Book a service
router.post('/book', async (req, res) => {
  try {
    const bookingData = {
      ...req.body,
      status: 'pending',
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
    };
    
    const docRef = await db.collection('serviceBookings').add(bookingData);
    res.status(201).json({ id: docRef.id, ...bookingData });
  } catch (error) {
    console.error('Error booking service:', error);
    res.status(500).json({ error: 'Failed to book service' });
  }
});

// Get user's service bookings
router.get('/bookings/:userId', async (req, res) => {
  try {
    const snapshot = await db
      .collection('serviceBookings')
      .where('userId', '==', req.params.userId)
      .orderBy('createdAt', 'desc')
      .get();
    
    const bookings = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    
    res.json(bookings);
  } catch (error) {
    console.error('Error fetching service bookings:', error);
    res.status(500).json({ error: 'Failed to fetch service bookings' });
  }
});

export { router as servicesController };
