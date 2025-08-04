import * as functions from 'firebase-functions';
import * as admin from 'firebase-admin';
import { checkUserRole } from './roleUtils';
import { logAction } from './loggingUtils';

// Only Super Admin can assign tasks
export const assignTask = functions.https.onCall(async (data, context) => {
  if (!context.auth) {
    throw new functions.https.HttpsError('unauthenticated', 'User must be authenticated');
  }
  const isSuperAdmin = await checkUserRole(context.auth.uid, 'superadmin');
  if (!isSuperAdmin) {
    throw new functions.https.HttpsError('permission-denied', 'Only Super Admin can assign tasks');
  }
  const { team, task, assignedTo } = data;
  if (!team || !task || !assignedTo) {
    throw new functions.https.HttpsError('invalid-argument', 'Missing required fields');
  }
  const taskRef = admin.firestore().collection('tasks').doc();
  await taskRef.set({
    id: taskRef.id,
    team,
    task,
    assignedTo,
    assignedBy: context.auth.uid,
    assignedAt: admin.firestore.FieldValue.serverTimestamp(),
    status: 'pending',
  });
  await logAction('assignTask', context.auth.uid, { taskId: taskRef.id, team, assignedTo });
  return { success: true, id: taskRef.id };
});
