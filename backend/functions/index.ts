import * as functions from 'firebase-functions';
import * as admin from 'firebase-admin';
import { checkUserRole, checkAnyRole } from './roleUtils';
import { logAction } from './loggingUtils';

admin.initializeApp();

// Sample: Add a new lead to CRM
export const addLead = functions.https.onCall(async (data, context) => {
  if (!context.auth) {
    throw new functions.https.HttpsError('unauthenticated', 'User must be authenticated');
  }
  // Only Super Admin or Sales Team can add leads
  const allowedRoles = ['superadmin', 'sales'];
  const hasRole = await checkAnyRole(context.auth.uid, allowedRoles);
  if (!hasRole) {
    throw new functions.https.HttpsError('permission-denied', 'Insufficient role');
  }
  const { name, email, phone } = data;
  if (!name || !email || !phone) {
    throw new functions.https.HttpsError('invalid-argument', 'Missing required fields');
  }
  const leadRef = admin.firestore().collection('leads').doc();
  await leadRef.set({
    id: leadRef.id,
    name,
    email,
    phone,
    status: 'new',
    createdAt: admin.firestore.FieldValue.serverTimestamp(),
  });
  await logAction('addLead', context.auth.uid, { leadId: leadRef.id, name, email });
  return { success: true, id: leadRef.id };
});

// Sample: Get all properties (Sales)
export const getProperties = functions.https.onRequest(async (req, res) => {
  try {
    const snapshot = await admin.firestore().collection('properties').get();
    const properties = snapshot.docs.map(doc => doc.data());
    res.status(200).json(properties);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Sample: Add a service request (Operations)
export const addServiceRequest = functions.https.onCall(async (data, context) => {
  if (!context.auth) {
    throw new functions.https.HttpsError('unauthenticated', 'User must be authenticated');
  }
  // Only Owner, Tenant, or Operation Team can add service requests
  const allowedRoles = ['owner', 'tenant', 'operations'];
  const hasRole = await checkAnyRole(context.auth.uid, allowedRoles);
  if (!hasRole) {
    throw new functions.https.HttpsError('permission-denied', 'Insufficient role');
  }
  const { propertyId, type, description } = data;
  if (!propertyId || !type || !description) {
    throw new functions.https.HttpsError('invalid-argument', 'Missing required fields');
  }
  const requestRef = admin.firestore().collection('serviceRequests').doc();
  await requestRef.set({
    id: requestRef.id,
    propertyId,
    type,
    description,
    status: 'open',
    requestedAt: admin.firestore.FieldValue.serverTimestamp(),
  });
  await logAction('addServiceRequest', context.auth.uid, { requestId: requestRef.id, propertyId, type });
  return { success: true, id: requestRef.id };
});
