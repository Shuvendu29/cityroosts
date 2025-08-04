import * as functions from 'firebase-functions';
import * as admin from 'firebase-admin';
import { checkUserRole } from './roleUtils';
import { logAction } from './loggingUtils';

// HR Admin can add employee
export const addEmployee = functions.https.onCall(async (data, context) => {
  if (!context.auth) {
    throw new functions.https.HttpsError('unauthenticated', 'User must be authenticated');
  }
  const isHRAdmin = await checkUserRole(context.auth.uid, 'hradmin');
  if (!isHRAdmin) {
    throw new functions.https.HttpsError('permission-denied', 'Only HR Admin can add employees');
  }
  const { name, email, role, department } = data;
  if (!name || !email || !role || !department) {
    throw new functions.https.HttpsError('invalid-argument', 'Missing required fields');
  }
  const empRef = admin.firestore().collection('employees').doc();
  await empRef.set({
    id: empRef.id,
    name,
    email,
    role,
    department,
    joinedAt: admin.firestore.FieldValue.serverTimestamp(),
  });
  await logAction('addEmployee', context.auth.uid, { employeeId: empRef.id, name, email });
  return { success: true, id: empRef.id };
});

// HR Admin can approve employee
export const approveEmployee = functions.https.onCall(async (data, context) => {
  if (!context.auth) {
    throw new functions.https.HttpsError('unauthenticated', 'User must be authenticated');
  }
  const isHRAdmin = await checkUserRole(context.auth.uid, 'hradmin');
  if (!isHRAdmin) {
    throw new functions.https.HttpsError('permission-denied', 'Only HR Admin can approve employees');
  }
  const { employeeId } = data;
  if (!employeeId) {
    throw new functions.https.HttpsError('invalid-argument', 'Missing employeeId');
  }
  await admin.firestore().collection('employees').doc(employeeId).update({ approved: true });
  await logAction('approveEmployee', context.auth.uid, { employeeId });
  return { success: true };
});
