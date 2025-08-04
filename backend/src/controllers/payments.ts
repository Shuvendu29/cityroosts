import { Router } from 'express';
import * as admin from 'firebase-admin';

const router = Router();
const db = admin.firestore();

// Get payments for a user
router.get('/user/:userId', async (req, res) => {
  try {
    const snapshot = await db
      .collection('payments')
      .where('tenantId', '==', req.params.userId)
      .orderBy('createdAt', 'desc')
      .get();
    
    const payments = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    
    res.json(payments);
  } catch (error) {
    console.error('Error fetching payments:', error);
    res.status(500).json({ error: 'Failed to fetch payments' });
  }
});

// Create payment intent
router.post('/create-intent', async (req, res) => {
  try {
    const { amount, tenantId, propertyId, description } = req.body;
    
    // Create payment record in Firestore
    const paymentData = {
      amount,
      tenantId,
      propertyId,
      description,
      status: 'pending',
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
    };
    
    const docRef = await db.collection('payments').add(paymentData);
    
    // TODO: Create Stripe payment intent
    const paymentIntent = {
      id: 'pi_' + docRef.id,
      client_secret: 'dummy_secret',
      amount,
      currency: 'inr',
    };
    
    res.json({ paymentIntent, paymentId: docRef.id });
  } catch (error) {
    console.error('Error creating payment intent:', error);
    res.status(500).json({ error: 'Failed to create payment intent' });
  }
});

// Confirm payment
router.post('/confirm/:paymentId', async (req, res) => {
  try {
    const { paymentId } = req.params;
    const { paymentIntentId } = req.body;
    
    // Update payment status
    await db.collection('payments').doc(paymentId).update({
      status: 'completed',
      paymentIntentId,
      completedAt: admin.firestore.FieldValue.serverTimestamp(),
    });
    
    res.json({ message: 'Payment confirmed successfully' });
  } catch (error) {
    console.error('Error confirming payment:', error);
    res.status(500).json({ error: 'Failed to confirm payment' });
  }
});

export { router as paymentsController };
