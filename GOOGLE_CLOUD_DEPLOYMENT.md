# 🚀 CityRoosts - Complete Google Cloud Deployment Guide

## 📋 Overview
This guide covers deploying your multi-platform CityRoosts application to Google Cloud Platform (GCP) using various services:

- **Web App**: Google Cloud Run (containerized React app)
- **Backend**: Firebase Functions + Cloud Functions
- **Database**: Firestore
- **Storage**: Firebase Storage + Cloud Storage
- **Authentication**: Firebase Auth
- **Mobile Apps**: Firebase backend support
- **Domain**: Cloud Load Balancer + SSL

## 🔧 Prerequisites

### 1. Install Required Tools
```bash
# Install Google Cloud CLI
# Download from: https://cloud.google.com/sdk/docs/install

# Install Docker Desktop
# Download from: https://www.docker.com/products/docker-desktop

# Install Firebase CLI
npm install -g firebase-tools

# Install additional tools
npm install -g @google-cloud/functions-framework
```

### 2. Google Cloud Project Setup
```bash
# Login to Google Cloud
gcloud auth login

# Set your project ID
gcloud config set project cityroosts-18e33

# Enable required APIs
gcloud services enable run.googleapis.com
gcloud services enable cloudbuild.googleapis.com
gcloud services enable containerregistry.googleapis.com
gcloud services enable firebase.googleapis.com
gcloud services enable firestore.googleapis.com
gcloud services enable storage-component.googleapis.com
gcloud services enable cloudresourcemanager.googleapis.com
```

## 🐳 Part 1: Containerize and Deploy Web Application to Cloud Run

### Step 1: Build and Test Docker Container Locally
```bash
cd "d:\Git hub repository\cityroosts"

# Build the Docker image
docker build -t cityroosts-web .

# Test locally
docker run -p 3000:3000 cityroosts-web
# Visit http://localhost:3000 to test
```

### Step 2: Push to Google Container Registry
```bash
# Configure Docker for GCR
gcloud auth configure-docker

# Tag the image for GCR
docker tag cityroosts-web gcr.io/cityroosts-18e33/cityroosts-web:latest

# Push to GCR
docker push gcr.io/cityroosts-18e33/cityroosts-web:latest
```

### Step 3: Deploy to Cloud Run
```bash
# Deploy to Cloud Run with environment variables
gcloud run deploy cityroosts-web \
  --image gcr.io/cityroosts-18e33/cityroosts-web:latest \
  --platform managed \
  --region us-central1 \
  --allow-unauthenticated \
  --port 3000 \
  --memory 1Gi \
  --cpu 1 \
  --max-instances 10 \
  --set-env-vars="REACT_APP_FIREBASE_PROJECT_ID=cityroosts-18e33,REACT_APP_FIREBASE_API_KEY=your-api-key,REACT_APP_FIREBASE_AUTH_DOMAIN=cityroosts-18e33.firebaseapp.com"

# Get the service URL
gcloud run services describe cityroosts-web --region=us-central1 --format="value(status.url)"
```

## 🔥 Part 2: Deploy Firebase Backend

### Step 1: Configure Firebase Project
```bash
cd "d:\Git hub repository\cityroosts"

# Login to Firebase
firebase login

# Initialize Firebase (if not already done)
firebase use cityroosts-18e33

# Install dependencies
cd backend
npm install
```

### Step 2: Set up Environment Variables for Firebase Functions
```bash
# Set configuration for Firebase Functions
firebase functions:config:set \
  razorpay.key_id="your_razorpay_key_id" \
  razorpay.key_secret="your_razorpay_key_secret" \
  app.domain="cityroosts.com"

# For Google Cloud integration
firebase functions:config:set \
  gcp.project_id="cityroosts-18e33" \
  gcp.region="us-central1"
```

### Step 3: Deploy Firebase Services
```bash
cd "d:\Git hub repository\cityroosts"

# Build backend
cd backend
npm run build

# Deploy all Firebase services
cd ..
firebase deploy

# Or deploy individual services:
# firebase deploy --only hosting
# firebase deploy --only functions
# firebase deploy --only firestore:rules
# firebase deploy --only storage
```

## 🗄️ Part 3: Database and Storage Setup

### Step 1: Configure Firestore
```bash
# Deploy Firestore rules
firebase deploy --only firestore:rules

# Deploy Firestore indexes
firebase deploy --only firestore:indexes
```

### Step 2: Set up Cloud Storage
```bash
# Create storage bucket for additional files
gsutil mb gs://cityroosts-18e33-storage

# Set bucket permissions
gsutil iam ch allUsers:objectViewer gs://cityroosts-18e33-storage

# Deploy Firebase Storage rules
firebase deploy --only storage
```

## 🌐 Part 4: Domain and SSL Configuration

### Step 1: Set up Load Balancer and SSL
```bash
# Reserve a static IP address
gcloud compute addresses create cityroosts-ip --global

# Get the IP address
gcloud compute addresses describe cityroosts-ip --global

# Create SSL certificate
gcloud compute ssl-certificates create cityroosts-ssl-cert \
  --domains=cityroosts.com,www.cityroosts.com \
  --global
```

### Step 2: Configure Domain Mapping
```bash
# Map custom domain to Cloud Run
gcloud run domain-mappings create \
  --service cityroosts-web \
  --domain cityroosts.com \
  --region us-central1

# Add Firebase hosting custom domain
firebase hosting:channel:deploy live
```

## 📱 Part 5: Mobile App Backend Configuration

### Update mobile app configuration for production:

#### For Flutter (mobile/lib/firebase_options.dart):
```dart
static const FirebaseOptions android = FirebaseOptions(
  apiKey: 'your-android-api-key',
  appId: 'your-android-app-id',
  messagingSenderId: 'your-sender-id',
  projectId: 'cityroosts-18e33',
  storageBucket: 'cityroosts-18e33.appspot.com',
);

static const FirebaseOptions ios = FirebaseOptions(
  apiKey: 'your-ios-api-key',
  appId: 'your-ios-app-id',
  messagingSenderId: 'your-sender-id',
  projectId: 'cityroosts-18e33',
  storageBucket: 'cityroosts-18e33.appspot.com',
  iosClientId: 'your-ios-client-id',
  iosBundleId: 'com.cityroosts.app',
);
```

## 🔒 Part 6: Security and Environment Setup

### Step 1: Create Service Account for Deployment
```bash
# Create service account
gcloud iam service-accounts create cityroosts-deployer \
  --display-name="CityRoosts Deployment Service Account"

# Grant necessary roles
gcloud projects add-iam-policy-binding cityroosts-18e33 \
  --member="serviceAccount:cityroosts-deployer@cityroosts-18e33.iam.gserviceaccount.com" \
  --role="roles/run.admin"

gcloud projects add-iam-policy-binding cityroosts-18e33 \
  --member="serviceAccount:cityroosts-deployer@cityroosts-18e33.iam.gserviceaccount.com" \
  --role="roles/storage.admin"

# Create and download key
gcloud iam service-accounts keys create key.json \
  --iam-account=cityroosts-deployer@cityroosts-18e33.iam.gserviceaccount.com
```

### Step 2: Set up Secrets in Google Secret Manager
```bash
# Enable Secret Manager
gcloud services enable secretmanager.googleapis.com

# Create secrets
echo "your_razorpay_key_id" | gcloud secrets create razorpay-key-id --data-file=-
echo "your_razorpay_key_secret" | gcloud secrets create razorpay-key-secret --data-file=-
echo "your_firebase_api_key" | gcloud secrets create firebase-api-key --data-file=-

# Grant access to Cloud Run
gcloud secrets add-iam-policy-binding razorpay-key-id \
  --member="serviceAccount:cityroosts-deployer@cityroosts-18e33.iam.gserviceaccount.com" \
  --role="roles/secretmanager.secretAccessor"
```

## 🚀 Part 7: Automated Deployment with Cloud Build

### Create cloudbuild.yaml:
```yaml
steps:
  # Build the container image
  - name: 'gcr.io/cloud-builders/docker'
    args: ['build', '-t', 'gcr.io/$PROJECT_ID/cityroosts-web:$COMMIT_SHA', '.']
  
  # Push the container image to Container Registry
  - name: 'gcr.io/cloud-builders/docker'
    args: ['push', 'gcr.io/$PROJECT_ID/cityroosts-web:$COMMIT_SHA']
  
  # Deploy container image to Cloud Run
  - name: 'gcr.io/google.com/cloudsdktool/cloud-sdk'
    entrypoint: gcloud
    args:
    - 'run'
    - 'deploy'
    - 'cityroosts-web'
    - '--image'
    - 'gcr.io/$PROJECT_ID/cityroosts-web:$COMMIT_SHA'
    - '--region'
    - 'us-central1'
    - '--platform'
    - 'managed'
    - '--allow-unauthenticated'

  # Deploy Firebase Functions
  - name: 'gcr.io/$PROJECT_ID/firebase'
    args: ['deploy', '--only=functions']
    dir: 'backend'

images:
  - 'gcr.io/$PROJECT_ID/cityroosts-web:$COMMIT_SHA'
```

### Set up Cloud Build trigger:
```bash
# Connect to GitHub repository
gcloud builds triggers create github \
  --repo-name=cityroosts \
  --repo-owner=Shuvendu29 \
  --branch-pattern="^main$" \
  --build-config=cloudbuild.yaml
```

## 📊 Part 8: Monitoring and Logging

### Set up monitoring:
```bash
# Enable monitoring APIs
gcloud services enable monitoring.googleapis.com
gcloud services enable logging.googleapis.com

# Create uptime check
gcloud alpha monitoring uptime create cityroosts-uptime \
  --display-name="CityRoosts Uptime Check" \
  --http-check-path="/" \
  --hostname="cityroosts.com"
```

## 🧪 Part 9: Testing Deployment

### Verification Steps:
```bash
# Test Cloud Run service
curl -H "Authorization: Bearer $(gcloud auth print-identity-token)" \
  https://cityroosts-web-xxxxxxxxx-uc.a.run.app

# Test Firebase Functions
curl https://us-central1-cityroosts-18e33.cloudfunctions.net/api/health

# Test Firestore connection
firebase firestore:get users --limit=1

# Check logs
gcloud run services logs read cityroosts-web --region=us-central1
firebase functions:log
```

## 💰 Part 10: Cost Optimization

### Set up billing alerts:
```bash
# Create budget
gcloud billing budgets create \
  --billing-account=YOUR_BILLING_ACCOUNT_ID \
  --display-name="CityRoosts Budget" \
  --budget-amount=100USD \
  --threshold-rule=percent=90,basis=CURRENT_SPEND
```

## 🔄 Part 11: Continuous Deployment Setup

### GitHub Actions for Google Cloud:
```yaml
name: Deploy to Google Cloud
on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v4
    
    - name: Setup Google Cloud
      uses: google-github-actions/setup-gcloud@v2
      with:
        project_id: cityroosts-18e33
        service_account_key: ${{ secrets.GCP_SA_KEY }}
    
    - name: Deploy to Cloud Run
      run: |
        gcloud builds submit --tag gcr.io/cityroosts-18e33/cityroosts-web
        gcloud run deploy cityroosts-web \
          --image gcr.io/cityroosts-18e33/cityroosts-web \
          --region us-central1 \
          --platform managed
```

## 📋 Deployment Checklist

- [ ] Google Cloud project created and configured
- [ ] Required APIs enabled
- [ ] Docker image built and pushed to GCR
- [ ] Cloud Run service deployed
- [ ] Firebase services deployed
- [ ] Custom domain configured with SSL
- [ ] Environment variables and secrets configured
- [ ] Monitoring and logging set up
- [ ] Mobile app configuration updated
- [ ] CI/CD pipeline configured

## 🆘 Troubleshooting

### Common Issues:
1. **Build failures**: Check Dockerfile and dependencies
2. **Permission denied**: Verify IAM roles and service accounts
3. **CORS issues**: Update Firebase hosting configuration
4. **SSL certificate issues**: Wait for domain verification (up to 24 hours)
5. **Function deployment fails**: Check Node.js version compatibility

### Support Commands:
```bash
# Check service status
gcloud run services list
firebase projects:list

# View logs
gcloud logging read "resource.type=cloud_run_revision"
firebase functions:log

# Debug containers
gcloud run services describe cityroosts-web --region=us-central1
```

Your CityRoosts application is now ready for production deployment on Google Cloud! 🎉
