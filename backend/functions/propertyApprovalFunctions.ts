import * as functions from 'firebase-functions';
import * as admin from 'firebase-admin';
import { checkUserRole } from './roleUtils';
import { logAction } from './loggingUtils';

// Only Operation Admin can approve property
export const approveProperty = functions.https.onCall(async (data, context) => {
  if (!context.auth) {
    throw new functions.https.HttpsError('unauthenticated', 'User must be authenticated');
  }
  const isOpAdmin = await checkUserRole(context.auth.uid, 'operationadmin');
  if (!isOpAdmin) {
    throw new functions.https.HttpsError('permission-denied', 'Only Operation Admin can approve properties');
  }
  const { propertyId } = data;
  if (!propertyId) {
    throw new functions.https.HttpsError('invalid-argument', 'Missing propertyId');
  }
  await admin.firestore().collection('properties').doc(propertyId).update({ status: 'active', approvedAt: admin.firestore.FieldValue.serverTimestamp() });
  await logAction('approveProperty', context.auth.uid, { propertyId });
  return { success: true };
});
