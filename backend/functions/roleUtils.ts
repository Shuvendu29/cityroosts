import * as admin from 'firebase-admin';

export async function checkUserRole(uid: string, requiredRole: string): Promise<boolean> {
  const user = await admin.auth().getUser(uid);
  const customClaims = user.customClaims || {};
  return customClaims.role === requiredRole;
}

export async function checkAnyRole(uid: string, allowedRoles: string[]): Promise<boolean> {
  const user = await admin.auth().getUser(uid);
  const customClaims = user.customClaims || {};
  return allowedRoles.includes(customClaims.role);
}
