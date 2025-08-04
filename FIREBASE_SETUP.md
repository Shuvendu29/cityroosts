# Firebase Setup Guide for CityRoosts

This guide will help you set up Firebase for the CityRoosts multi-platform application.

## Prerequisites

- Node.js (version 14 or higher)
- Flutter SDK
- Google account
- Firebase CLI

## Step 1: Install Firebase CLI

```bash
npm install -g firebase-tools
```

## Step 2: Create Firebase Project

1. Go to the [Firebase Console](https://console.firebase.google.com/)
2. Click "Create a project"
3. Project name: `cityroosts`
4. Enable Google Analytics (recommended)
5. Choose your Google Analytics account
6. Click "Create project"

## Step 3: Enable Authentication

1. In the Firebase Console, go to Authentication
2. Click "Get started"
3. Go to "Sign-in method" tab
4. Enable the following providers:
   - Email/Password
   - Google
   - Facebook (optional)

## Step 4: Set up Firestore Database

1. Go to Firestore Database
2. Click "Create database"
3. Choose "Start in test mode" (we'll update rules later)
4. Choose your location (closest to your users)

## Step 5: Set up Storage

1. Go to Storage
2. Click "Get started"
3. Accept the default rules for now

## Step 6: Web App Setup

1. In Project settings, click "Add app" and choose "Web"
2. App nickname: `CityRoosts Web`
3. Enable Firebase Hosting
4. Copy the Firebase config object
5. Replace the config in `web/src/firebase/config.ts`

Example config:
```typescript
export const firebaseConfig = {
  apiKey: "your-api-key",
  authDomain: "cityroosts.firebaseapp.com",
  projectId: "cityroosts",
  storageBucket: "cityroosts.appspot.com",
  messagingSenderId: "123456789",
  appId: "your-app-id"
};
```

## Step 7: Mobile App Setup (Android)

1. In Project settings, click "Add app" and choose "Android"
2. Android package name: `com.cityroosts.app`
3. Download `google-services.json`
4. Place it in `mobile/android/app/`

## Step 8: Mobile App Setup (iOS)

1. In Project settings, click "Add app" and choose "iOS"
2. iOS bundle ID: `com.cityroosts.app`
3. Download `GoogleService-Info.plist`
4. Place it in `mobile/ios/Runner/`

## Step 9: Initialize Firebase CLI

In your project root directory:

```bash
firebase login
firebase init
```

Select:
- Firestore
- Functions
- Hosting
- Storage

Choose existing project: `cityroosts`

## Step 10: Deploy Security Rules

```bash
firebase deploy --only firestore:rules
firebase deploy --only storage
```

## Step 11: Install Dependencies

### Web App
```bash
cd web
npm install
```

### Backend Functions
```bash
cd backend
npm install
```

### Mobile App
```bash
cd mobile
flutter pub get
```

## Step 12: Start Development

### Web App
```bash
cd web
npm start
```

### Backend Functions (Local)
```bash
cd backend
npm run serve
```

### Mobile App
```bash
cd mobile
flutter run
```

## Step 13: Deploy to Production

### Functions
```bash
cd backend
npm run deploy
```

### Web App
```bash
cd web
npm run build
firebase deploy --only hosting
```

## Configuration Files

After setup, your Firebase config files should be updated with actual values:

- `web/src/firebase/config.ts`
- `mobile/android/app/google-services.json`
- `mobile/ios/Runner/GoogleService-Info.plist`

## Security Considerations

1. Update Firestore rules in production
2. Set up proper CORS policies
3. Configure authentication domains
4. Set up Firebase App Check (recommended)

## Troubleshooting

### Common Issues

1. **CORS errors**: Make sure your domain is added to authorized domains in Authentication settings
2. **Missing dependencies**: Run `npm install` or `flutter pub get`
3. **Build errors**: Check that all Firebase config files are in place
4. **Authentication issues**: Verify API keys and project settings

### Getting Help

- Firebase Documentation: https://firebase.google.com/docs
- Flutter Firebase: https://firebase.flutter.dev/
- Firebase Support: https://firebase.google.com/support

## Next Steps

After Firebase setup:
1. Test authentication flows
2. Create sample data in Firestore
3. Test file uploads to Storage
4. Set up CI/CD pipelines
5. Configure monitoring and analytics
