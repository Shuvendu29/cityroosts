# CityRoosts - GitHub and Cloud Deployment Guide

## Step 1: Create GitHub Repository

### Manual GitHub Repository Creation:
1. Go to [GitHub.com](https://github.com) and sign in
2. Click the "+" icon in the top right corner
3. Select "New repository"
4. Fill in the details:
   - **Repository name**: `cityroosts`
   - **Description**: `Multi-platform house rental application with Flutter mobile app, React web app, and Firebase backend`
   - **Visibility**: Choose Public or Private
   - **DO NOT** initialize with README, .gitignore, or license (we already have these)
5. Click "Create repository"

### Connect Local Repository to GitHub:
After creating the repository, run these commands in your terminal:

```bash
cd "d:\Git hub repository\cityroosts"
git remote add origin https://github.com/YOUR_USERNAME/cityroosts.git
git branch -M main
git push -u origin main
```

Replace `YOUR_USERNAME` with your actual GitHub username.

## Step 2: Prepare for Firebase Deployment

### Before Deploying to Firebase:
1. **Install Firebase CLI** (if not already installed):
   ```bash
   npm install -g firebase-tools
   ```

2. **Login to Firebase**:
   ```bash
   firebase login
   ```

3. **Set up your Firebase project**:
   ```bash
   firebase projects:list
   firebase use cityroosts-18e33
   ```

4. **Deploy to Firebase**:
   ```bash
   firebase deploy
   ```

### Environment Setup for Firebase:
1. Copy your Firebase service account key to the functions directory
2. Set up environment variables for production:
   ```bash
   firebase functions:config:set razorpay.key_id="your_razorpay_key"
   firebase functions:config:set razorpay.key_secret="your_razorpay_secret"
   ```

## Step 3: Google Cloud Engine Deployment

### Containerize the Application:
1. **Create Dockerfile for web app** (if not exists):
   ```dockerfile
   FROM node:18-alpine
   WORKDIR /app
   COPY web/package*.json ./
   RUN npm install
   COPY web/ ./
   RUN npm run build
   EXPOSE 3000
   CMD ["npm", "start"]
   ```

2. **Build and push to Google Container Registry**:
   ```bash
   # Build the Docker image
   docker build -t gcr.io/cityroosts-18e33/cityroosts-web ./web

   # Push to Google Container Registry
   docker push gcr.io/cityroosts-18e33/cityroosts-web
   ```

3. **Deploy to Google Cloud Run**:
   ```bash
   gcloud run deploy cityroosts-web \
     --image gcr.io/cityroosts-18e33/cityroosts-web \
     --platform managed \
     --region us-central1 \
     --allow-unauthenticated
   ```

## Step 4: Security Checklist Before Deployment

- [ ] Firebase service account key is NOT in the repository
- [ ] Environment variables are configured properly
- [ ] Firestore security rules are implemented
- [ ] Firebase Functions have proper authentication
- [ ] API keys are stored securely
- [ ] CORS is configured correctly
- [ ] Rate limiting is implemented

## Step 5: Mobile App Deployment

### Android Deployment:
1. **Build Android APK**:
   ```bash
   cd mobile
   flutter build apk --release
   ```

2. **Prepare for Google Play Store**:
   ```bash
   flutter build appbundle --release
   ```

### iOS Deployment:
1. **Build iOS app**:
   ```bash
   cd mobile
   flutter build ios --release
   ```

2. **Archive and upload to App Store Connect via Xcode**

## Domain Configuration

### Set up custom domain (cityroosts.com):
1. **For Firebase Hosting**:
   ```bash
   firebase hosting:channel:deploy live --only hosting
   ```

2. **Configure DNS records**:
   - Point your domain to Firebase Hosting
   - Set up SSL certificates (automatic with Firebase)

3. **Add custom domain in Firebase Console**:
   - Go to Hosting section
   - Click "Add custom domain"
   - Follow the verification steps

## Monitoring and Maintenance

### Set up monitoring:
1. **Google Cloud Monitoring**
2. **Firebase Performance Monitoring**
3. **Firebase Analytics**
4. **Error reporting with Crashlytics**

### Regular maintenance:
- Update dependencies regularly
- Monitor security vulnerabilities
- Review and update security rules
- Monitor application performance
- Regular database backups

## Troubleshooting

### Common Issues:
1. **Build failures**: Check package.json dependencies
2. **Authentication issues**: Verify Firebase config
3. **CORS errors**: Check Firebase hosting configuration
4. **Payment gateway issues**: Verify Razorpay configuration

### Support Resources:
- Firebase Documentation: https://firebase.google.com/docs
- Google Cloud Documentation: https://cloud.google.com/docs
- Flutter Documentation: https://flutter.dev/docs
- React Documentation: https://reactjs.org/docs
