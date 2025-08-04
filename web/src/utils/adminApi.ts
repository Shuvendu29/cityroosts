import { getFunctions, httpsCallable } from 'firebase/functions';
import { app } from './firebase';
const functions = getFunctions(app);

export const addEmployee = httpsCallable(functions, 'addEmployee');
export const approveEmployee = httpsCallable(functions, 'approveEmployee');
export const approveProperty = httpsCallable(functions, 'approveProperty');
export const assignTask = httpsCallable(functions, 'assignTask');
export const getCRMData = httpsCallable(functions, 'getCRMData');
