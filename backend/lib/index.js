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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.onPaymentComplete = exports.onPropertyCreate = exports.onUserCreate = exports.api = void 0;
const functions = __importStar(require("firebase-functions"));
const admin = __importStar(require("firebase-admin"));
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
// Controllers
const properties_1 = require("./controllers/properties");
const payments_1 = require("./controllers/payments");
const services_1 = require("./controllers/services");
const users_1 = require("./controllers/users");
// Initialize Firebase Admin
admin.initializeApp();
// Create Express app
const app = (0, express_1.default)();
// Middleware
app.use((0, cors_1.default)({ origin: true }));
app.use(express_1.default.json());
// Routes
app.use('/api/properties', properties_1.propertiesController);
app.use('/api/payments', payments_1.paymentsController);
app.use('/api/services', services_1.servicesController);
app.use('/api/users', users_1.usersController);
// Health check
app.get('/health', (req, res) => {
    res.status(200).json({ status: 'OK', timestamp: new Date().toISOString() });
});
// Export the Express app as a Firebase Function
exports.api = functions.https.onRequest(app);
// Firestore Triggers
exports.onUserCreate = functions.auth.user().onCreate(async (user) => {
    try {
        await admin.firestore().collection('users').doc(user.uid).set({
            email: user.email,
            createdAt: admin.firestore.FieldValue.serverTimestamp(),
            role: 'tenant', // Default role
            profile: {
                name: user.displayName || '',
                verified: false,
            },
        });
        console.log(`User profile created for ${user.uid}`);
    }
    catch (error) {
        console.error('Error creating user profile:', error);
    }
});
exports.onPropertyCreate = functions.firestore
    .document('properties/{propertyId}')
    .onCreate(async (snap, context) => {
    const propertyData = snap.data();
    const propertyId = context.params.propertyId;
    try {
        // Send notification to admin team
        await admin.firestore().collection('notifications').add({
            type: 'NEW_PROPERTY',
            propertyId,
            ownerId: propertyData.ownerId,
            message: `New property listed: ${propertyData.title}`,
            createdAt: admin.firestore.FieldValue.serverTimestamp(),
            read: false,
        });
        console.log(`Property ${propertyId} created, notification sent`);
    }
    catch (error) {
        console.error('Error handling property creation:', error);
    }
});
exports.onPaymentComplete = functions.firestore
    .document('payments/{paymentId}')
    .onUpdate(async (change, context) => {
    const before = change.before.data();
    const after = change.after.data();
    const paymentId = context.params.paymentId;
    // Check if payment status changed to completed
    if (before.status !== 'completed' && after.status === 'completed') {
        try {
            // Update tenant's payment record
            await admin.firestore()
                .collection('users')
                .doc(after.tenantId)
                .collection('paymentHistory')
                .doc(paymentId)
                .set({
                amount: after.amount,
                propertyId: after.propertyId,
                paidAt: admin.firestore.FieldValue.serverTimestamp(),
                status: 'completed',
            });
            // Send notification to property owner
            await admin.firestore().collection('notifications').add({
                type: 'PAYMENT_RECEIVED',
                userId: after.ownerId,
                paymentId,
                amount: after.amount,
                message: `Payment received: ₹${after.amount}`,
                createdAt: admin.firestore.FieldValue.serverTimestamp(),
                read: false,
            });
            console.log(`Payment ${paymentId} completed, records updated`);
        }
        catch (error) {
            console.error('Error handling payment completion:', error);
        }
    }
});
//# sourceMappingURL=index.js.map