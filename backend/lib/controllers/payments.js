"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.paymentsController = void 0;
const express_1 = require("express");
const admin = __importStar(require("firebase-admin"));
const router = (0, express_1.Router)();
exports.paymentsController = router;
const db = admin.firestore();
// Get payments for a user
router.get('/user/:userId', async (req, res) => {
    try {
        const snapshot = await db
            .collection('payments')
            .where('tenantId', '==', req.params.userId)
            .orderBy('createdAt', 'desc')
            .get();
        const payments = snapshot.docs.map(doc => (Object.assign({ id: doc.id }, doc.data())));
        res.json(payments);
    }
    catch (error) {
        console.error('Error fetching payments:', error);
        res.status(500).json({ error: 'Failed to fetch payments' });
    }
});
// Create payment intent
router.post('/create-intent', async (req, res) => {
    try {
        const { amount, tenantId, propertyId, description } = req.body;
        // Create payment record in Firestore
        const paymentData = {
            amount,
            tenantId,
            propertyId,
            description,
            status: 'pending',
            createdAt: admin.firestore.FieldValue.serverTimestamp(),
        };
        const docRef = await db.collection('payments').add(paymentData);
        // TODO: Create Stripe payment intent
        const paymentIntent = {
            id: 'pi_' + docRef.id,
            client_secret: 'dummy_secret',
            amount,
            currency: 'inr',
        };
        res.json({ paymentIntent, paymentId: docRef.id });
    }
    catch (error) {
        console.error('Error creating payment intent:', error);
        res.status(500).json({ error: 'Failed to create payment intent' });
    }
});
// Confirm payment
router.post('/confirm/:paymentId', async (req, res) => {
    try {
        const { paymentId } = req.params;
        const { paymentIntentId } = req.body;
        // Update payment status
        await db.collection('payments').doc(paymentId).update({
            status: 'completed',
            paymentIntentId,
            completedAt: admin.firestore.FieldValue.serverTimestamp(),
        });
        res.json({ message: 'Payment confirmed successfully' });
    }
    catch (error) {
        console.error('Error confirming payment:', error);
        res.status(500).json({ error: 'Failed to confirm payment' });
    }
});
//# sourceMappingURL=payments.js.map