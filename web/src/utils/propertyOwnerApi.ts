import { db } from './firebase';
import { getFunctions, httpsCallable } from 'firebase/functions';
import { app } from './firebase';
import { collection, addDoc, updateDoc, doc } from 'firebase/firestore';

export async function signAgreement(ownerId: string) {
  // Save agreement status in Firestore
  await updateDoc(doc(db, 'owners', ownerId), { agreementSigned: true });
}

export async function handoverKey(ownerId: string) {
  await updateDoc(doc(db, 'owners', ownerId), { keyHandedOver: true });
}

export async function uploadPropertyDetails(ownerId: string, details: any) {
  // Add property to Firestore
  const propertyRef = await addDoc(collection(db, 'properties'), {
    ...details,
    ownerId,
    status: 'pending',
    createdAt: new Date().toISOString(),
  });
  return propertyRef.id;
}

export async function requestApproval(propertyId: string) {
  // Call a cloud function to notify operations head
  const functions = getFunctions(app);
  const approveProperty = httpsCallable(functions, 'requestPropertyApproval');
  await approveProperty({ propertyId });
}

export async function approveProperty(propertyId: string) {
  // Operations head approves property
  await updateDoc(doc(db, 'properties', propertyId), { status: 'active', approvedAt: new Date().toISOString() });
}
