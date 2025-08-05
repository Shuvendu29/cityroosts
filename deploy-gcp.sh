#!/bin/bash

# CityRoosts Google Cloud Deployment Script
# Run this script to deploy your application to Google Cloud

set -e  # Exit on any error

echo "🚀 Starting CityRoosts deployment to Google Cloud..."

# Configuration
PROJECT_ID="cityroosts-18e33"
REGION="us-central1"
SERVICE_NAME="cityroosts-web"
IMAGE_NAME="gcr.io/$PROJECT_ID/$SERVICE_NAME"

# Check if required tools are installed
command -v gcloud >/dev/null 2>&1 || { echo "❌ Google Cloud CLI is required but not installed. Aborting." >&2; exit 1; }
command -v docker >/dev/null 2>&1 || { echo "❌ Docker is required but not installed. Aborting." >&2; exit 1; }
command -v firebase >/dev/null 2>&1 || { echo "❌ Firebase CLI is required but not installed. Aborting." >&2; exit 1; }

echo "✅ All required tools are installed"

# Set project
echo "🔧 Setting Google Cloud project..."
gcloud config set project $PROJECT_ID

# Enable required APIs
echo "🔧 Enabling required Google Cloud APIs..."
gcloud services enable run.googleapis.com
gcloud services enable cloudbuild.googleapis.com
gcloud services enable containerregistry.googleapis.com

# Build web application
echo "📦 Building web application..."
cd web
npm install
npm run build
cd ..

# Build Docker image
echo "🐳 Building Docker image..."
docker build -t $IMAGE_NAME:latest .

# Configure Docker for GCR
echo "🔧 Configuring Docker for Google Container Registry..."
gcloud auth configure-docker

# Push image to GCR
echo "📤 Pushing image to Google Container Registry..."
docker push $IMAGE_NAME:latest

# Deploy to Cloud Run
echo "🚀 Deploying to Cloud Run..."
gcloud run deploy $SERVICE_NAME \
  --image $IMAGE_NAME:latest \
  --platform managed \
  --region $REGION \
  --allow-unauthenticated \
  --port 3000 \
  --memory 1Gi \
  --cpu 1 \
  --max-instances 10 \
  --set-env-vars "NODE_ENV=production,REACT_APP_FIREBASE_PROJECT_ID=$PROJECT_ID,REACT_APP_FIREBASE_AUTH_DOMAIN=$PROJECT_ID.firebaseapp.com"

# Get service URL
SERVICE_URL=$(gcloud run services describe $SERVICE_NAME --region=$REGION --format="value(status.url)")
echo "✅ Web application deployed successfully!"
echo "🌐 Service URL: $SERVICE_URL"

# Deploy Firebase backend
echo "🔥 Deploying Firebase backend..."
cd backend
npm install
npm run build
cd ..

firebase use $PROJECT_ID
firebase deploy --only functions,firestore:rules,storage

echo "🎉 Deployment completed successfully!"
echo ""
echo "📋 Deployment Summary:"
echo "   Web App: $SERVICE_URL"
echo "   Firebase Functions: https://us-central1-$PROJECT_ID.cloudfunctions.net/"
echo "   Firestore: Configured with security rules"
echo "   Storage: Configured with security rules"
echo ""
echo "🔍 Next steps:"
echo "   1. Test your application at: $SERVICE_URL"
echo "   2. Configure custom domain if needed"
echo "   3. Set up monitoring and alerts"
echo "   4. Configure CI/CD pipeline with Cloud Build"
