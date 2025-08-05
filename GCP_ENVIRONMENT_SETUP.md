# 🛠️ CityRoosts Google Cloud Environment Setup

## 📋 Complete Pre-Deployment Checklist

### 1. Required Software Installation

#### Windows Users:
```powershell
# Install Chocolatey (if not installed)
Set-ExecutionPolicy Bypass -Scope Process -Force; [System.Net.ServicePointManager]::SecurityProtocol = [System.Net.ServicePointManager]::SecurityProtocol -bor 3072; iex ((New-Object System.Net.WebClient).DownloadString('https://community.chocolatey.org/install.ps1'))

# Install required tools
choco install googlechrome
choco install nodejs
choco install docker-desktop
choco install git
```

#### Manual Downloads:
1. **Google Cloud CLI**: https://cloud.google.com/sdk/docs/install
2. **Docker Desktop**: https://www.docker.com/products/docker-desktop
3. **Node.js 18+**: https://nodejs.org/
4. **Git**: https://git-scm.com/downloads

#### Firebase CLI:
```bash
npm install -g firebase-tools
```

### 2. Google Cloud Project Setup

#### Create Project (if not exists):
```bash
# Login to Google Cloud
gcloud auth login

# Create new project
gcloud projects create cityroosts-18e33 --name="CityRoosts"

# Set billing account (replace with your billing account ID)
gcloud billing projects link cityroosts-18e33 --billing-account=XXXXXX-XXXXXX-XXXXXX

# Set as default project
gcloud config set project cityroosts-18e33
```

#### Enable Required APIs:
```bash
gcloud services enable run.googleapis.com
gcloud services enable cloudbuild.googleapis.com
gcloud services enable containerregistry.googleapis.com
gcloud services enable firebase.googleapis.com
gcloud services enable firestore.googleapis.com
gcloud services enable storage-component.googleapis.com
gcloud services enable secretmanager.googleapis.com
gcloud services enable monitoring.googleapis.com
gcloud services enable logging.googleapis.com
```

### 3. Firebase Project Setup

#### Connect Firebase to Google Cloud:
```bash
# Login to Firebase
firebase login

# Create Firebase project (or use existing)
firebase projects:create cityroosts-18e33

# Use the project
firebase use cityroosts-18e33

# Initialize Firebase in your project directory
cd "d:\Git hub repository\cityroosts"
firebase init
```

#### During Firebase init, select:
- ✅ Firestore: Configure security rules and indexes files
- ✅ Functions: Configure a Cloud Functions directory and its files
- ✅ Hosting: Configure files for Firebase Hosting
- ✅ Storage: Configure a security rules file for Cloud Storage

### 4. Environment Variables Setup

#### Create production environment file:
```bash
# Create .env.production in web directory
cd web
echo REACT_APP_FIREBASE_PROJECT_ID=cityroosts-18e33 > .env.production
echo REACT_APP_FIREBASE_API_KEY=your-api-key >> .env.production
echo REACT_APP_FIREBASE_AUTH_DOMAIN=cityroosts-18e33.firebaseapp.com >> .env.production
echo REACT_APP_FIREBASE_DATABASE_URL=https://cityroosts-18e33.firebaseio.com >> .env.production
echo REACT_APP_FIREBASE_STORAGE_BUCKET=cityroosts-18e33.appspot.com >> .env.production
```

#### Set Firebase Functions configuration:
```bash
firebase functions:config:set razorpay.key_id="your_razorpay_key_id"
firebase functions:config:set razorpay.key_secret="your_razorpay_key_secret"
firebase functions:config:set app.domain="cityroosts.com"
firebase functions:config:set app.env="production"
```

### 5. Service Account Setup

#### Create service account for deployment:
```bash
gcloud iam service-accounts create cityroosts-deployer \
  --display-name="CityRoosts Deployment Service Account" \
  --description="Service account for deploying CityRoosts application"

# Assign necessary roles
gcloud projects add-iam-policy-binding cityroosts-18e33 \
  --member="serviceAccount:cityroosts-deployer@cityroosts-18e33.iam.gserviceaccount.com" \
  --role="roles/run.admin"

gcloud projects add-iam-policy-binding cityroosts-18e33 \
  --member="serviceAccount:cityroosts-deployer@cityroosts-18e33.iam.gserviceaccount.com" \
  --role="roles/storage.admin"

gcloud projects add-iam-policy-binding cityroosts-18e33 \
  --member="serviceAccount:cityroosts-deployer@cityroosts-18e33.iam.gserviceaccount.com" \
  --role="roles/cloudbuild.builds.editor"

# Create and download key
gcloud iam service-accounts keys create cityroosts-sa-key.json \
  --iam-account=cityroosts-deployer@cityroosts-18e33.iam.gserviceaccount.com
```

### 6. Security Setup with Secret Manager

#### Store sensitive data in Secret Manager:
```bash
# Enable Secret Manager
gcloud services enable secretmanager.googleapis.com

# Create secrets
echo "your_razorpay_key_id" | gcloud secrets create razorpay-key-id --data-file=-
echo "your_razorpay_key_secret" | gcloud secrets create razorpay-key-secret --data-file=-
echo "your_firebase_api_key" | gcloud secrets create firebase-api-key --data-file=-
echo "your_jwt_secret" | gcloud secrets create jwt-secret --data-file=-

# Grant access to the service account
gcloud secrets add-iam-policy-binding razorpay-key-id \
  --member="serviceAccount:cityroosts-deployer@cityroosts-18e33.iam.gserviceaccount.com" \
  --role="roles/secretmanager.secretAccessor"
```

### 7. Database and Storage Setup

#### Initialize Firestore:
```bash
# Create Firestore database
gcloud firestore databases create --region=us-central1

# Deploy Firestore rules and indexes
firebase deploy --only firestore
```

#### Set up Cloud Storage:
```bash
# Create storage bucket for additional files
gsutil mb gs://cityroosts-18e33-uploads

# Set bucket permissions
gsutil iam ch allUsers:objectViewer gs://cityroosts-18e33-uploads

# Deploy Firebase Storage rules
firebase deploy --only storage
```

### 8. Domain and SSL Configuration (Optional)

#### Reserve static IP:
```bash
gcloud compute addresses create cityroosts-ip --global
gcloud compute addresses describe cityroosts-ip --global
```

#### Create SSL certificate:
```bash
gcloud compute ssl-certificates create cityroosts-ssl-cert \
  --domains=cityroosts.com,www.cityroosts.com \
  --global
```

### 9. Monitoring and Alerting Setup

#### Create log-based metrics:
```bash
gcloud logging metrics create cityroosts_errors \
  --description="Count of application errors" \
  --log-filter='resource.type="cloud_run_revision" AND severity>=ERROR'
```

#### Set up uptime monitoring:
```bash
gcloud alpha monitoring uptime create \
  --display-name="CityRoosts Uptime Check" \
  --http-check-path="/" \
  --hostname="cityroosts-web-xxxxxxxxx-uc.a.run.app"
```

### 10. Final Verification

#### Test all tools:
```bash
# Test Google Cloud CLI
gcloud auth list
gcloud config list

# Test Docker
docker --version
docker run hello-world

# Test Firebase CLI
firebase projects:list

# Test Node.js and npm
node --version
npm --version
```

## 🚀 Ready for Deployment!

After completing all the above steps, you can proceed with deployment using:

1. **Automated deployment script**: `deploy-gcp.bat`
2. **Manual deployment**: Follow the `GOOGLE_CLOUD_DEPLOYMENT.md` guide
3. **CI/CD pipeline**: Use the `cloudbuild.yaml` configuration

## 📞 Support Information

### Useful Commands:
```bash
# Check project status
gcloud projects describe cityroosts-18e33

# List enabled services
gcloud services list --enabled

# Check Cloud Run services
gcloud run services list

# Check Firebase projects
firebase projects:list

# View logs
gcloud logging read "resource.type=cloud_run_revision" --limit=50
```

### Common Troubleshooting:
- **Permission denied**: Check IAM roles and service account permissions
- **API not enabled**: Enable required APIs using gcloud services enable
- **Build failures**: Check Dockerfile and build logs
- **Function deployment fails**: Verify Firebase configuration and Node.js version

Your environment is now ready for Google Cloud deployment! 🎉
