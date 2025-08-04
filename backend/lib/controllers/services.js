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
exports.servicesController = void 0;
const express_1 = require("express");
const admin = __importStar(require("firebase-admin"));
const router = (0, express_1.Router)();
exports.servicesController = router;
const db = admin.firestore();
// Get all services
router.get('/', async (req, res) => {
    try {
        const snapshot = await db.collection('services').get();
        const services = snapshot.docs.map(doc => (Object.assign({ id: doc.id }, doc.data())));
        res.json(services);
    }
    catch (error) {
        console.error('Error fetching services:', error);
        res.status(500).json({ error: 'Failed to fetch services' });
    }
});
// Book a service
router.post('/book', async (req, res) => {
    try {
        const bookingData = Object.assign(Object.assign({}, req.body), { status: 'pending', createdAt: admin.firestore.FieldValue.serverTimestamp() });
        const docRef = await db.collection('serviceBookings').add(bookingData);
        res.status(201).json(Object.assign({ id: docRef.id }, bookingData));
    }
    catch (error) {
        console.error('Error booking service:', error);
        res.status(500).json({ error: 'Failed to book service' });
    }
});
// Get user's service bookings
router.get('/bookings/:userId', async (req, res) => {
    try {
        const snapshot = await db
            .collection('serviceBookings')
            .where('userId', '==', req.params.userId)
            .orderBy('createdAt', 'desc')
            .get();
        const bookings = snapshot.docs.map(doc => (Object.assign({ id: doc.id }, doc.data())));
        res.json(bookings);
    }
    catch (error) {
        console.error('Error fetching service bookings:', error);
        res.status(500).json({ error: 'Failed to fetch service bookings' });
    }
});
//# sourceMappingURL=services.js.map