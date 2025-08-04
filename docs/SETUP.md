# CityRoosts Setup Guide

## Prerequisites

Before you begin, ensure you have the following installed:

### Required Software
- **Node.js** (v16 or higher) - [Download](https://nodejs.org/)
- **Flutter SDK** (v3.0 or higher) - [Installation Guide](https://docs.flutter.dev/get-started/install)
- **Firebase CLI** - [Installation Guide](https://firebase.google.com/docs/cli)
- **Git** - [Download](https://git-scm.com/)
- **Visual Studio Code** (recommended) - [Download](https://code.visualstudio.com/)

### Optional Tools
- **Android Studio** (for Android development)
- **Xcode** (for iOS development - Mac only)

## Project Setup

### 1. Clone and Install Dependencies

```bash
# Navigate to project directory
cd d:\Projects\cityroosts

# Install main dependencies
npm install

# Install web dependencies
cd web
npm install
cd ..

# Install backend dependencies
cd backend
npm install
cd ..

# Install Flutter dependencies
cd mobile
flutter pub get
cd ..
```

### 2. Firebase Setup

#### Create Firebase Project
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Create a project"
3. Enter project name: `cityroosts-project`
4. Enable Google Analytics (optional)
5. Create project

#### Enable Firebase Services
1. **Authentication**
   - Go to Authentication > Sign-in method
   - Enable Email/Password
   - Enable Google Sign-in
   - Add domain: `cityroosts.com`

2. **Firestore Database**
   - Go to Firestore Database
   - Create database in production mode
   - Choose location (e.g., asia-south1)

3. **Storage**
   - Go to Storage
   - Get started with default rules

4. **Hosting**
   - Go to Hosting
   - Get started

#### Configure Firebase CLI
```bash
# Login to Firebase
firebase login

# Initialize Firebase in project
firebase init

# Select:
# - Functions (for backend)
# - Firestore (for database)
# - Storage (for file uploads)
# - Hosting (for web deployment)

# Use existing project: cityroosts-project
```

#### Download Configuration Files
1. **Web Config**
   - Go to Project Settings > General
   - Under "Your apps", click "Web" icon
   - Register app: `cityroosts-web`
   - Download `firebase-config.js`
   - Copy config to `web/src/firebase/config.ts`

2. **Mobile Config**
   - Register Android app: `com.cityroosts.mobile`
   - Download `google-services.json`
   - Place in `mobile/android/app/`
   - Register iOS app: `com.cityroosts.mobile`
   - Download `GoogleService-Info.plist`
   - Place in `mobile/ios/Runner/`

### 3. Environment Configuration

#### Web Environment (.env)
Create `web/.env`:
```
REACT_APP_FIREBASE_API_KEY=your_api_key
REACT_APP_FIREBASE_AUTH_DOMAIN=cityroosts-project.firebaseapp.com
REACT_APP_FIREBASE_PROJECT_ID=cityroosts-project
REACT_APP_FIREBASE_STORAGE_BUCKET=cityroosts-project.appspot.com
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
REACT_APP_FIREBASE_APP_ID=your_app_id
REACT_APP_STRIPE_PUBLISHABLE_KEY=your_stripe_key
```

#### Backend Environment (.env)
Create `backend/.env`:
```
STRIPE_SECRET_KEY=your_stripe_secret_key
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_app_password
```

### 4. Domain Setup

#### DNS Configuration
1. Purchase domain: `cityroosts.com`
2. Configure DNS with your domain registrar:
   ```
   Type: A
   Name: @
   Value: Firebase Hosting IP
   
   Type: CNAME
   Name: www
   Value: cityroosts-project.web.app
   ```

#### Firebase Hosting Custom Domain
1. Go to Firebase Console > Hosting
2. Click "Add custom domain"
3. Enter `cityroosts.com`
4. Follow verification steps

### 5. Payment Integration (Stripe)

#### Stripe Setup
1. Create account at [Stripe](https://stripe.com/)
2. Get API keys from Dashboard
3. Add webhook endpoint: `https://cityroosts.com/api/webhooks/stripe`
4. Enable events: `payment_intent.succeeded`, `payment_intent.payment_failed`

### 6. Development Environment

#### Start Development Servers
```bash
# Terminal 1: Firebase Emulators
firebase emulators:start

# Terminal 2: Web Development
cd web
npm start

# Terminal 3: Backend Functions
cd backend
npm run serve

# Terminal 4: Mobile Development
cd mobile
flutter run
```

#### Access URLs
- Web App: http://localhost:3000
- Firebase Emulator UI: http://localhost:4000
- Functions: http://localhost:5001
- Mobile: Device/Emulator

## Deployment

### Web Deployment
```bash
# Build and deploy web app
cd web
npm run build
firebase deploy --only hosting
```

### Backend Deployment
```bash
# Deploy cloud functions
cd backend
npm run deploy
```

### Mobile Deployment

#### Android
```bash
cd mobile
flutter build apk --release
# Upload to Google Play Console
```

#### iOS
```bash
cd mobile
flutter build ios --release
# Upload to App Store Connect using Xcode
```

## Troubleshooting

### Common Issues

#### Flutter SDK Not Found
- Ensure Flutter is in your PATH
- Run `flutter doctor` to check setup

#### Firebase CLI Issues
- Run `firebase login --reauth`
- Check internet connection
- Verify project permissions

#### Node.js Dependency Issues
- Delete `node_modules` and `package-lock.json`
- Run `npm install` again
- Check Node.js version compatibility

#### Mobile Build Issues
- Clean build cache: `flutter clean`
- Update dependencies: `flutter pub get`
- Check Android SDK/Xcode setup

### Getting Help
- GitHub Issues: Create an issue in the repository
- Documentation: Check `/docs` folder
- Firebase Support: [Firebase Help Center](https://support.google.com/firebase/)
- Flutter Support: [Flutter Documentation](https://docs.flutter.dev/)

## Next Steps
1. Complete Firebase configuration
2. Set up payment processing
3. Configure push notifications
4. Set up analytics and monitoring
5. Test on real devices
6. Deploy to production
