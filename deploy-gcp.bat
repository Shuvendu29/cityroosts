@echo off
REM CityRoosts Google Cloud Deployment Script for Windows
REM Run this script to deploy your application to Google Cloud

echo 🚀 Starting CityRoosts deployment to Google Cloud...

REM Configuration
set PROJECT_ID=cityroosts-18e33
set REGION=us-central1
set SERVICE_NAME=cityroosts-web
set IMAGE_NAME=gcr.io/%PROJECT_ID%/%SERVICE_NAME%

REM Check if required tools are installed
where gcloud >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ❌ Google Cloud CLI is required but not installed. Please install it first.
    pause
    exit /b 1
)

where docker >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ❌ Docker is required but not installed. Please install Docker Desktop first.
    pause
    exit /b 1
)

where firebase >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ❌ Firebase CLI is required but not installed. Install with: npm install -g firebase-tools
    pause
    exit /b 1
)

echo ✅ All required tools are installed

REM Set project
echo 🔧 Setting Google Cloud project...
gcloud config set project %PROJECT_ID%

REM Enable required APIs
echo 🔧 Enabling required Google Cloud APIs...
gcloud services enable run.googleapis.com
gcloud services enable cloudbuild.googleapis.com
gcloud services enable containerregistry.googleapis.com

REM Build web application
echo 📦 Building web application...
cd web
call npm install
call npm run build
cd ..

REM Build Docker image
echo 🐳 Building Docker image...
docker build -t %IMAGE_NAME%:latest .

REM Configure Docker for GCR
echo 🔧 Configuring Docker for Google Container Registry...
gcloud auth configure-docker

REM Push image to GCR
echo 📤 Pushing image to Google Container Registry...
docker push %IMAGE_NAME%:latest

REM Deploy to Cloud Run
echo 🚀 Deploying to Cloud Run...
gcloud run deploy %SERVICE_NAME% ^
  --image %IMAGE_NAME%:latest ^
  --platform managed ^
  --region %REGION% ^
  --allow-unauthenticated ^
  --port 3000 ^
  --memory 1Gi ^
  --cpu 1 ^
  --max-instances 10 ^
  --set-env-vars "NODE_ENV=production,REACT_APP_FIREBASE_PROJECT_ID=%PROJECT_ID%,REACT_APP_FIREBASE_AUTH_DOMAIN=%PROJECT_ID%.firebaseapp.com"

REM Get service URL
for /f "tokens=*" %%i in ('gcloud run services describe %SERVICE_NAME% --region=%REGION% --format="value(status.url)"') do set SERVICE_URL=%%i
echo ✅ Web application deployed successfully!
echo 🌐 Service URL: %SERVICE_URL%

REM Deploy Firebase backend
echo 🔥 Deploying Firebase backend...
cd backend
call npm install
call npm run build
cd ..

firebase use %PROJECT_ID%
firebase deploy --only functions,firestore:rules,storage

echo 🎉 Deployment completed successfully!
echo.
echo 📋 Deployment Summary:
echo    Web App: %SERVICE_URL%
echo    Firebase Functions: https://us-central1-%PROJECT_ID%.cloudfunctions.net/
echo    Firestore: Configured with security rules
echo    Storage: Configured with security rules
echo.
echo 🔍 Next steps:
echo    1. Test your application at: %SERVICE_URL%
echo    2. Configure custom domain if needed
echo    3. Set up monitoring and alerts
echo    4. Configure CI/CD pipeline with Cloud Build

pause
