import * as functions from 'firebase-functions';
import * as admin from 'firebase-admin';
import { checkAnyRole } from './roleUtils';
import { logAction } from './loggingUtils';

// Sales, Maintenance, and Operation teams can access CRM
export const getCRMData = functions.https.onCall(async (data, context) => {
  if (!context.auth) {
    throw new functions.https.HttpsError('unauthenticated', 'User must be authenticated');
  }
  const allowedRoles = ['sales', 'maintenance', 'operations'];
  const hasRole = await checkAnyRole(context.auth.uid, allowedRoles);
  if (!hasRole) {
    throw new functions.https.HttpsError('permission-denied', 'Insufficient role');
  }
  // Example: fetch owner and customer requests
  const ownersSnap = await admin.firestore().collection('owners').get();
  const customersSnap = await admin.firestore().collection('customers').get();
  await logAction('getCRMData', context.auth.uid, {});
  return {
    owners: ownersSnap.docs.map(doc => doc.data()),
    customers: customersSnap.docs.map(doc => doc.data()),
  };
});
