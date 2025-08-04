@echo off
setlocal enabledelayedexpansion

REM CityRoosts Deployment Script for Windows
REM This script sets up and deploys the CityRoosts multi-platform application

echo 🏠 CityRoosts Deployment Script for Windows
echo ==========================================

REM Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% neq 0 (
    echo ❌ Node.js not found. Please install Node.js first.
    exit /b 1
)

REM Check if npm is installed
where npm >nul 2>nul
if %ERRORLEVEL% neq 0 (
    echo ❌ npm not found. Please install npm first.
    exit /b 1
)

REM Check if Firebase CLI is installed
where firebase >nul 2>nul
if %ERRORLEVEL% neq 0 (
    echo ❌ Firebase CLI not found. Installing...
    npm install -g firebase-tools
)

REM Check if Flutter is installed
where flutter >nul 2>nul
if %ERRORLEVEL% neq 0 (
    echo ❌ Flutter not found. Please install Flutter SDK first.
    echo Download from: https://docs.flutter.dev/get-started/install/windows
    exit /b 1
)

goto main

:check_directory
if not exist "%~1" (
    echo ❌ Directory %~1 not found
    exit /b 1
)
goto :eof

:install_dependencies
echo 📦 Installing dependencies...

REM Root dependencies
echo Installing root dependencies...
call npm install
if %ERRORLEVEL% neq 0 (
    echo ❌ Failed to install root dependencies
    exit /b 1
)

REM Web dependencies
echo Installing web dependencies...
cd web
call npm install
if %ERRORLEVEL% neq 0 (
    echo ❌ Failed to install web dependencies
    exit /b 1
)
cd ..

REM Backend dependencies
echo Installing backend dependencies...
cd backend
call npm install
if %ERRORLEVEL% neq 0 (
    echo ❌ Failed to install backend dependencies
    exit /b 1
)
cd ..

REM Mobile dependencies
echo Installing mobile dependencies...
cd mobile
call flutter pub get
if %ERRORLEVEL% neq 0 (
    echo ❌ Failed to install mobile dependencies
    exit /b 1
)
cd ..

echo ✅ Dependencies installed successfully
goto :eof

:build_applications
echo 🔨 Building applications...

REM Build web app
echo Building web application...
cd web
call npm run build
if %ERRORLEVEL% neq 0 (
    echo ❌ Failed to build web application
    exit /b 1
)
cd ..

REM Build mobile app (Android)
echo Building Android application...
cd mobile
call flutter build apk --release
if %ERRORLEVEL% neq 0 (
    echo ❌ Failed to build Android application
    exit /b 1
)
cd ..

echo ✅ Applications built successfully
goto :eof

:deploy_firebase
echo 🚀 Deploying to Firebase...

REM Deploy Firestore rules
call firebase deploy --only firestore:rules
if %ERRORLEVEL% neq 0 (
    echo ❌ Failed to deploy Firestore rules
    exit /b 1
)

REM Deploy Storage rules
call firebase deploy --only storage
if %ERRORLEVEL% neq 0 (
    echo ❌ Failed to deploy Storage rules
    exit /b 1
)

REM Deploy Functions
call firebase deploy --only functions
if %ERRORLEVEL% neq 0 (
    echo ❌ Failed to deploy Functions
    exit /b 1
)

REM Deploy Hosting
call firebase deploy --only hosting
if %ERRORLEVEL% neq 0 (
    echo ❌ Failed to deploy Hosting
    exit /b 1
)

echo ✅ Firebase deployment completed
goto :eof

:setup_firebase
echo 🔥 Setting up Firebase...

REM Login to Firebase
call firebase login
if %ERRORLEVEL% neq 0 (
    echo ❌ Firebase login failed
    exit /b 1
)

REM Initialize Firebase (if not already done)
if not exist "firebase.json" (
    call firebase init
    if %ERRORLEVEL% neq 0 (
        echo ❌ Firebase initialization failed
        exit /b 1
    )
)

echo ✅ Firebase setup completed
goto :eof

:validate_firebase_config
echo 🔍 Validating Firebase configuration...

REM Check web config
findstr /C:"your-api-key" "web\src\firebase\config.ts" >nul 2>nul
if %ERRORLEVEL% equ 0 (
    echo ❌ Please update Firebase config in web\src\firebase\config.ts
    exit /b 1
)

REM Check Android config
if not exist "mobile\android\app\google-services.json" (
    echo ❌ Missing google-services.json for Android
    echo Please download from Firebase Console and place in mobile\android\app\
    exit /b 1
)

REM Check iOS config
if not exist "mobile\ios\Runner\GoogleService-Info.plist" (
    echo ❌ Missing GoogleService-Info.plist for iOS
    echo Please download from Firebase Console and place in mobile\ios\Runner\
    exit /b 1
)

echo ✅ Firebase configuration validated
goto :eof

:run_tests
echo 🧪 Running tests...

REM Web tests
echo Running web tests...
cd web
call npm run test --if-present
if %ERRORLEVEL% equ 0 (
    echo ✅ Web tests passed
) else (
    echo ⚠️ Web tests failed or not configured
)
cd ..

REM Mobile tests
echo Running mobile tests...
cd mobile
call flutter test
if %ERRORLEVEL% equ 0 (
    echo ✅ Mobile tests passed
) else (
    echo ⚠️ Mobile tests failed or not configured
)
cd ..

REM Backend tests
echo Running backend tests...
cd backend
call npm run test --if-present
if %ERRORLEVEL% equ 0 (
    echo ✅ Backend tests passed
) else (
    echo ⚠️ Backend tests failed or not configured
)
cd ..
goto :eof

:start_dev
echo 🚀 Starting development servers...

REM Start Firebase emulators in background
echo Starting Firebase emulators...
start "Firebase Emulators" cmd /c "firebase emulators:start --only firestore,functions,hosting,storage"

REM Wait for emulators to start
timeout /t 10 /nobreak >nul

REM Start web dev server in background
echo Starting web development server...
cd web
start "Web Dev Server" cmd /c "npm start"
cd ..

echo ✅ Development servers started
echo 📱 Web app: http://localhost:3000
echo 🔥 Firebase emulators: http://localhost:4000
echo.
echo To run mobile app:
echo cd mobile ^&^& flutter run
goto :eof

:show_help
echo Usage: %0 [COMMAND]
echo.
echo Commands:
echo   setup     - Setup Firebase and install dependencies
echo   install   - Install all dependencies
echo   build     - Build all applications
echo   test      - Run all tests
echo   deploy    - Deploy to Firebase
echo   dev       - Start development servers
echo   validate  - Validate Firebase configuration
echo   help      - Show this help message
echo.
goto :eof

:main
if "%1"=="setup" (
    call :check_directory "web"
    call :check_directory "mobile"
    call :check_directory "backend"
    call :setup_firebase
    call :install_dependencies
) else if "%1"=="install" (
    call :install_dependencies
) else if "%1"=="build" (
    call :validate_firebase_config
    call :build_applications
) else if "%1"=="test" (
    call :run_tests
) else if "%1"=="deploy" (
    call :validate_firebase_config
    call :build_applications
    call :deploy_firebase
) else if "%1"=="dev" (
    call :start_dev
) else if "%1"=="validate" (
    call :validate_firebase_config
) else if "%1"=="help" (
    call :show_help
) else if "%1"=="--help" (
    call :show_help
) else if "%1"=="-h" (
    call :show_help
) else if "%1"=="" (
    call :show_help
) else (
    echo ❌ Unknown command: %1
    call :show_help
    exit /b 1
)

echo.
echo 🎉 Operation completed successfully!
