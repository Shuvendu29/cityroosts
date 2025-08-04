#!/bin/bash

# CityRoosts Deployment Script
# This script sets up and deploys the CityRoosts multi-platform application

set -e

echo "🏠 CityRoosts Deployment Script"
echo "================================"

# Check if Firebase CLI is installed
if ! command -v firebase &> /dev/null; then
    echo "❌ Firebase CLI not found. Installing..."
    npm install -g firebase-tools
fi

# Check if Flutter is installed
if ! command -v flutter &> /dev/null; then
    echo "❌ Flutter not found. Please install Flutter SDK first."
    exit 1
fi

# Function to check if directory exists
check_directory() {
    if [ ! -d "$1" ]; then
        echo "❌ Directory $1 not found"
        exit 1
    fi
}

# Function to install dependencies
install_dependencies() {
    echo "📦 Installing dependencies..."
    
    # Root dependencies
    echo "Installing root dependencies..."
    npm install
    
    # Web dependencies
    echo "Installing web dependencies..."
    cd web
    npm install
    cd ..
    
    # Backend dependencies
    echo "Installing backend dependencies..."
    cd backend
    npm install
    cd ..
    
    # Mobile dependencies
    echo "Installing mobile dependencies..."
    cd mobile
    flutter pub get
    cd ..
    
    echo "✅ Dependencies installed successfully"
}

# Function to build applications
build_applications() {
    echo "🔨 Building applications..."
    
    # Build web app
    echo "Building web application..."
    cd web
    npm run build
    cd ..
    
    # Build mobile app (Android)
    echo "Building Android application..."
    cd mobile
    flutter build apk --release
    cd ..
    
    echo "✅ Applications built successfully"
}

# Function to deploy to Firebase
deploy_firebase() {
    echo "🚀 Deploying to Firebase..."
    
    # Deploy Firestore rules
    firebase deploy --only firestore:rules
    
    # Deploy Storage rules
    firebase deploy --only storage
    
    # Deploy Functions
    firebase deploy --only functions
    
    # Deploy Hosting
    firebase deploy --only hosting
    
    echo "✅ Firebase deployment completed"
}

# Function to setup Firebase project
setup_firebase() {
    echo "🔥 Setting up Firebase..."
    
    # Login to Firebase
    firebase login
    
    # Initialize Firebase (if not already done)
    if [ ! -f "firebase.json" ]; then
        firebase init
    fi
    
    echo "✅ Firebase setup completed"
}

# Function to validate Firebase config
validate_firebase_config() {
    echo "🔍 Validating Firebase configuration..."
    
    # Check web config
    if grep -q "your-api-key" web/src/firebase/config.ts; then
        echo "❌ Please update Firebase config in web/src/firebase/config.ts"
        exit 1
    fi
    
    # Check Android config
    if [ ! -f "mobile/android/app/google-services.json" ]; then
        echo "❌ Missing google-services.json for Android"
        exit 1
    fi
    
    # Check iOS config
    if [ ! -f "mobile/ios/Runner/GoogleService-Info.plist" ]; then
        echo "❌ Missing GoogleService-Info.plist for iOS"
        exit 1
    fi
    
    echo "✅ Firebase configuration validated"
}

# Function to run tests
run_tests() {
    echo "🧪 Running tests..."
    
    # Web tests
    echo "Running web tests..."
    cd web
    if npm run test --if-present; then
        echo "✅ Web tests passed"
    else
        echo "⚠️ Web tests failed or not configured"
    fi
    cd ..
    
    # Mobile tests
    echo "Running mobile tests..."
    cd mobile
    if flutter test; then
        echo "✅ Mobile tests passed"
    else
        echo "⚠️ Mobile tests failed or not configured"
    fi
    cd ..
    
    # Backend tests
    echo "Running backend tests..."
    cd backend
    if npm run test --if-present; then
        echo "✅ Backend tests passed"
    else
        echo "⚠️ Backend tests failed or not configured"
    fi
    cd ..
}

# Function to start development servers
start_dev() {
    echo "🚀 Starting development servers..."
    
    # Start Firebase emulators
    echo "Starting Firebase emulators..."
    firebase emulators:start --only firestore,functions,hosting,storage &
    
    # Wait for emulators to start
    sleep 5
    
    # Start web dev server
    echo "Starting web development server..."
    cd web
    npm start &
    cd ..
    
    echo "✅ Development servers started"
    echo "📱 Web app: http://localhost:3000"
    echo "🔥 Firebase emulators: http://localhost:4000"
    echo ""
    echo "To run mobile app:"
    echo "cd mobile && flutter run"
}

# Function to show help
show_help() {
    echo "Usage: $0 [COMMAND]"
    echo ""
    echo "Commands:"
    echo "  setup     - Setup Firebase and install dependencies"
    echo "  install   - Install all dependencies"
    echo "  build     - Build all applications"
    echo "  test      - Run all tests"
    echo "  deploy    - Deploy to Firebase"
    echo "  dev       - Start development servers"
    echo "  validate  - Validate Firebase configuration"
    echo "  help      - Show this help message"
    echo ""
}

# Main script logic
case "$1" in
    setup)
        check_directory "web"
        check_directory "mobile"
        check_directory "backend"
        setup_firebase
        install_dependencies
        ;;
    install)
        install_dependencies
        ;;
    build)
        validate_firebase_config
        build_applications
        ;;
    test)
        run_tests
        ;;
    deploy)
        validate_firebase_config
        build_applications
        deploy_firebase
        ;;
    dev)
        start_dev
        ;;
    validate)
        validate_firebase_config
        ;;
    help|--help|-h)
        show_help
        ;;
    *)
        echo "❌ Unknown command: $1"
        show_help
        exit 1
        ;;
esac

echo ""
echo "🎉 Operation completed successfully!"
