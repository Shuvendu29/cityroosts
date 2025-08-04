import * as functions from 'firebase-functions';
import * as admin from 'firebase-admin';
import express from 'express';
import cors from 'cors';

// Controllers
import { propertiesController } from './controllers/properties';
import { paymentsController } from './controllers/payments';
import { servicesController } from './controllers/services';
import { usersController } from './controllers/users';

// Initialize Firebase Admin
admin.initializeApp();

// Create Express app
const app = express();

// Middleware
app.use(cors({ origin: true }));
app.use(express.json());

// Routes
app.use('/api/properties', propertiesController);
app.use('/api/payments', paymentsController);
app.use('/api/services', servicesController);
app.use('/api/users', usersController);

// Health check
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Export the Express app as a Firebase Function
export const api = functions.https.onRequest(app);

// Firestore Triggers
export const onUserCreate = functions.auth.user().onCreate(async (user) => {
  try {
    await admin.firestore().collection('users').doc(user.uid).set({
      email: user.email,
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
      role: 'tenant', // Default role
      profile: {
        name: user.displayName || '',
        verified: false,
      },
    });
    console.log(`User profile created for ${user.uid}`);
  } catch (error) {
    console.error('Error creating user profile:', error);
  }
});

export const onPropertyCreate = functions.firestore
  .document('properties/{propertyId}')
  .onCreate(async (snap, context) => {
    const propertyData = snap.data();
    const propertyId = context.params.propertyId;
    
    try {
      // Send notification to admin team
      await admin.firestore().collection('notifications').add({
        type: 'NEW_PROPERTY',
        propertyId,
        ownerId: propertyData.ownerId,
        message: `New property listed: ${propertyData.title}`,
        createdAt: admin.firestore.FieldValue.serverTimestamp(),
        read: false,
      });
      
      console.log(`Property ${propertyId} created, notification sent`);
    } catch (error) {
      console.error('Error handling property creation:', error);
    }
  });

export const onPaymentComplete = functions.firestore
  .document('payments/{paymentId}')
  .onUpdate(async (change, context) => {
    const before = change.before.data();
    const after = change.after.data();
    const paymentId = context.params.paymentId;
    
    // Check if payment status changed to completed
    if (before.status !== 'completed' && after.status === 'completed') {
      try {
        // Update tenant's payment record
        await admin.firestore()
          .collection('users')
          .doc(after.tenantId)
          .collection('paymentHistory')
          .doc(paymentId)
          .set({
            amount: after.amount,
            propertyId: after.propertyId,
            paidAt: admin.firestore.FieldValue.serverTimestamp(),
            status: 'completed',
          });

        // Send notification to property owner
        await admin.firestore().collection('notifications').add({
          type: 'PAYMENT_RECEIVED',
          userId: after.ownerId,
          paymentId,
          amount: after.amount,
          message: `Payment received: ₹${after.amount}`,
          createdAt: admin.firestore.FieldValue.serverTimestamp(),
          read: false,
        });

        console.log(`Payment ${paymentId} completed, records updated`);
      } catch (error) {
        console.error('Error handling payment completion:', error);
      }
    }
  });
