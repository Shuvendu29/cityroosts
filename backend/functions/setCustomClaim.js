const admin = require('firebase-admin');

// Initialize Admin SDK (use your service account key)
admin.initializeApp({
  credential: admin.credential.cert(require('./serviceAccountKey.json')),
});

const uid = 'PASTE_USER_UID_HERE'; // Replace with your user's UID

admin.auth().setCustomUserClaims(uid, { role: 'propertyOwner' })
  .then(() => {
    console.log('Custom claim set for user:', uid);
    process.exit(0);
  })
  .catch((error) => {
    console.error('Error setting custom claim:', error);
    process.exit(1);
  });
