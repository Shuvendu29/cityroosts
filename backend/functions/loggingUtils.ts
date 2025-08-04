import * as admin from 'firebase-admin';

export async function logAction(action: string, userId: string, details: any) {
  await admin.firestore().collection('logs').add({
    action,
    userId,
    details,
    timestamp: admin.firestore.FieldValue.serverTimestamp(),
  });
}
