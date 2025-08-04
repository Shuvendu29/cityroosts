const admin = require('firebase-admin');
admin.initializeApp({
  credential: admin.credential.cert(require('./serviceAccountKey.json')),
});

const db = admin.firestore();

// Replace with your demo user's UID
const demoOwnerId = 'PASTE_DEMO_USER_UID_HERE';
const ownerData = {
  id: demoOwnerId,
  name: 'Demo Owner',
  phone: '1234567890'
};

const propertyData = {
  ownerId: demoOwnerId,
  title: 'Demo Property',
  location: 'Demo Location',
  status: 'pending',
  images: [],
  liveLocation: ''
};

async function run() {
  // Create owner document
  await db.collection('owners').doc(demoOwnerId).set(ownerData);
  // Create property document
  await db.collection('properties').add(propertyData);
  console.log('Demo owner and property created!');
  process.exit(0);
}

run().catch(err => {
  console.error(err);
  process.exit(1);
});
